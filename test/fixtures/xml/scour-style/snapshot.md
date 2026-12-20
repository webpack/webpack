## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? text[21,22] attr[27,32|34,60|33,34|60,61]" attr[62,67|69,155|68,69|155,156]" open[22,157|23,26] close[157,163|159,162] text[163,164] end=164
```

## parses: tree

```
Document[0,164]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: Element[22,163] name="svg" name[23,26] content[157,157] startTag[22,157] endTag[157,163]
    attributes[0]: Attribute[27,61] name="xmlns" value="http://www.w3.org/2000/svg" name[27,32] value[34,60]
    attributes[1]: Attribute[62,156] name="style" value="  ; ;;property1:      value1 ;   ;; property2   :value2; property3 : value3 ; ;    ; ;" name[62,67] value[69,155]
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg" style="  ; ;;property1:	 


 value1 ; 	 ;; property2   :value2; property3 : value3 ;	;
 
 ; ;"></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" style="  ; ;;property1:      value1 ;   ;; property2   :value2; property3 : value3 ; ;    ; ;"/>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" style="property1:value1;property2:value2;property3:value3"/>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg style="  ; ;;property1:      value1 ;   ;; property2   :value2; property3 : value3 ; ;    ; ;" xmlns="http://www.w3.org/2000/svg"/>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0"?>
<svg xmlns="http://www.w3.org/2000/svg" style="  ; ;;property1:	 


 value1 ; 	 ;; property2   :value2; property3 : value3 ;	;
 
 ; ;"></svg>

```
