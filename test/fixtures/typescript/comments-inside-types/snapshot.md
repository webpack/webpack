## blanks: code

```
let named                                                                     ;
let lines   
                  
               
 ;
let unterminated             ;

```

## tokenizes: tokens

```
name[0,3] name[4,9] ;[78,79] name[80,83] name[84,89] ;[129,130] name[131,134] name[135,147] ;[160,161] end=162
```

## parses: tree

```
Program[0,162] sourceType="module"
  body[0]: VariableDeclaration[0,79] kind="let"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,9] name="named"
  body[1]: VariableDeclaration[80,130] kind="let"
    declarations: VariableDeclarator[84,89]
      id: Identifier[84,89] name="lines"
  body[2]: VariableDeclaration[131,161] kind="let"
    declarations: VariableDeclarator[135,147]
      id: Identifier[135,147] name="unterminated"
```

## prints {"mode":"beautify"}: code

```
let named;
let lines;
let unterminated;
```

## prints {"mode":"minify"}: code

```
let named;let lines;let unterminated;
```

## prints {"mode":"copy"}: code

```
let named                                                                     ;
let lines   
                  
               
 ;
let unterminated             ;

```

## writes TypeScript's nodes: tree

```
Program[0,162] sourceType="module"
  body[0]: VariableDeclaration[0,79] kind="let"
    declarations: VariableDeclarator[4,78]
      id: Identifier[4,78] name="named"
        typeAnnotation: TSTypeAnnotation[9,78]
          typeAnnotation: TSTupleType[11,78]
            elementTypes[0]: TSNamedTupleMember[12,42]
              label: Identifier[12,17] name="first"
              elementType: TSStringKeyword[36,42]
            elementTypes[1]: TSNamedTupleMember[44,77] optional
              label: Identifier[44,50] name="second"
              elementType: TSNumberKeyword[71,77]
  body[1]: VariableDeclaration[80,130] kind="let"
    declarations: VariableDeclarator[84,129]
      id: Identifier[84,129] name="lines"
        typeAnnotation: TSTypeAnnotation[89,129]
          typeAnnotation: TSTupleType[91,129]
            elementTypes: TSNamedTupleMember[113,126]
              label: Identifier[113,118] name="label"
              elementType: TSStringKeyword[120,126]
  body[2]: VariableDeclaration[131,161] kind="let"
    declarations: VariableDeclarator[135,160]
      id: Identifier[135,160] name="unterminated"
        typeAnnotation: TSTypeAnnotation[147,160]
          typeAnnotation: TSTupleType[149,160]
            elementTypes: TSNamedTupleMember[150,159]
              label: Identifier[150,151] name="a"
              elementType: TSStringKeyword[153,159]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
let named: [first: string, second?: number];
let lines: [label: string];
let unterminated: [a: string];
```

## prints {"typescript":true,"mode":"minify"}: code

```
let named:[first:string,second?:number];let lines:[label:string];let unterminated:[a:string];
```
