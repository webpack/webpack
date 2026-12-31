## blanks: code

```
;                       
   
      
 

```

## writes TypeScript's nodes: tree

```
Program[0,38] sourceType="module"
  body: ExportDefaultDeclaration[0,37] exportKind="value"
    declaration: TSInterfaceDeclaration[15,37]
      id: Identifier[25,26] name="A"
      body: TSInterfaceBody[27,37]
        body: TSPropertySignature[30,35]
          key: Identifier[30,31] name="b"
          typeAnnotation: TSTypeAnnotation[31,34]
            typeAnnotation: TSTypeReference[33,34]
              typeName: Identifier[33,34] name="c"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
export default interface A {
  b: c;
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
export default interface A{b:c}
```

## tokenizes: tokens

```
;[0,1] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
```

## prints {"mode":"copy"}: code

```
;                       
   
      
 

```
