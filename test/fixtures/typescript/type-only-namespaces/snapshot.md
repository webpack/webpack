## blanks: code

```
;                
                         
                    
                   
                     
  
 
;                       
;                               
                          
 
const after = 1;

```

## tokenizes: tokens

```
;[0,1] ;[112,113] ;[137,138] const[199,204] name[205,210] =[211,212] num[213,214] ;[214,215] end=216
```

## parses: tree

```
Program[0,216] sourceType="module"
  body: VariableDeclaration[199,215] kind="const"
    declarations: VariableDeclarator[205,214]
      id: Identifier[205,210] name="after"
      init: Literal[213,214] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const after = 1;
```

## prints {"mode":"minify"}: code

```
const after=1;
```

## prints {"mode":"copy"}: code

```
;                
                         
                    
                   
                     
  
 
;                       
;                               
                          
 
const after = 1;

```

## writes TypeScript's nodes: tree

```
Program[0,216] sourceType="module"
  body[0]: TSModuleDeclaration[0,111] kind="namespace"
    id: Identifier[10,15] name="Types"
    body: TSModuleBlock[16,111]
      body[0]: ExportNamedDeclaration[19,43] exportKind="type"
        declaration: TSTypeAliasDeclaration[26,43]
          id: Identifier[31,33] name="Id"
          typeAnnotation: TSStringKeyword[36,42]
      body[1]: TSInterfaceDeclaration[45,64]
        id: Identifier[55,61] name="Hidden"
        body: TSInterfaceBody[62,64]
      body[2]: TSModuleDeclaration[66,109] kind="namespace"
        id: Identifier[76,82] name="Nested"
        body: TSModuleBlock[83,109]
          body: TSTypeAliasDeclaration[87,106]
            id: Identifier[92,96] name="Deep"
            typeAnnotation: TSNumberKeyword[99,105]
  body[1]: TSModuleDeclaration[112,136] kind="namespace"
    id: TSQualifiedName[122,133]
      left: Identifier[122,128] name="Dotted"
      right: Identifier[129,133] name="Name"
    body: TSModuleBlock[134,136]
  body[2]: ExportNamedDeclaration[137,198] exportKind="value"
    declaration: TSModuleDeclaration[144,198] kind="namespace"
      id: Identifier[154,167] name="ExportedTypes"
      body: TSModuleBlock[168,198]
        body: ExportNamedDeclaration[171,196] exportKind="type"
          declaration: TSInterfaceDeclaration[178,196]
            id: Identifier[188,193] name="Shape"
            body: TSInterfaceBody[194,196]
  body[3]: VariableDeclaration[199,215] kind="const"
    declarations: VariableDeclarator[205,214]
      id: Identifier[205,210] name="after"
      init: Literal[213,214] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
namespace Types {
  export type Id = string;
  interface Hidden {}
  namespace Nested {
    type Deep = number;
  }
}
namespace Dotted.Name {}
export namespace ExportedTypes {
  export interface Shape {}
}
const after = 1;
```

## prints {"typescript":true,"mode":"minify"}: code

```
namespace Types{export type Id=string;interface Hidden{}namespace Nested{type Deep=number}}namespace Dotted.Name{}export namespace ExportedTypes{export interface Shape{}}const after=1;
```
