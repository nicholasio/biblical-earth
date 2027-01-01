"""Import the two course KMZs and unzipped PDF folders (maps, notes)."""
from pathlib import Path
import sys, json, zipfile, shutil, xml.etree.ElementTree as ET
root=Path(sys.argv[1])
for folder,dest in [('maps','sheets'),('notes','notes')]:
    target=Path('public',dest);target.mkdir(exist_ok=True)
    pdfs=sorted((root/folder).glob('*.pdf'));assert len(pdfs)==12
    for i,path in enumerate(pdfs):shutil.copyfile(path,target/f'{i}.pdf')
places=[];lines={}
for source in ['ISRAEL CITIES','JERUSALEM PLACES']:
    kml=ET.fromstring(zipfile.ZipFile(root/(source+' 2024.kmz')).read('doc.kml'))
    for item in kml.findall('.//{*}Placemark'):
        name=item.find('{*}name').text.strip('()') if item.find('{*}name').text.startswith('(') else item.find('{*}name').text
        coords=[[round(float(n),6) for n in pair.split(',')[:2]] for pair in item.find('.//{*}coordinates').text.split()]
        if len(coords)>1:
            if name!='Untitled Path':lines[name]=coords
            continue
        lon,lat=coords[0]
        if not (32<lon<38 and 27<lat<35) or name=='JERUSALEM':continue
        if name=='Ramp':name+=(' (west)' if lon<35.236 else ' (east)')
        name={'Tiberius':'Tiberias','Jericho OT':'Jericho','Jericho NT':'Jericho (NT)','Kadesh-Barnea?':'Kadesh-barnea?','Bethshemesh':'Beth Shemesh','Mt. Carmel':'Mount Carmel','Evil Counsel':'Hill of Evil Counsel','Hinnom':'Hinnom Valley','Kidron':'Kidron Valley'}.get(name,name.replace('Mt ','Mount '))
        places.append([name,lon,lat,source.startswith('JERUSALEM')])
Path('src/locations.json').write_text(json.dumps({'places':places,'lines':lines},indent=1)+'\n')
