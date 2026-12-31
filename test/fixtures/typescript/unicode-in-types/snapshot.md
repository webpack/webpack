## blanks: code

```
let x         = 1;
;                  
;                         
let after = "é";

```

## tokenizes: tokens

```
name[0,3] name[4,5] =[14,15] num[16,17] ;[17,18] ;[19,20] ;[39,40] name[66,69] name[70,75] =[76,77] string[78,81|79,80]="é" ;[81,82] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="let"
    declarations: VariableDeclarator[4,17]
      id: Identifier[4,5] name="x"
      init: Literal[16,17] value=1 raw="1"
  body[1]: VariableDeclaration[66,82] kind="let"
    declarations: VariableDeclarator[70,81]
      id: Identifier[70,75] name="after"
      init: Literal[78,81] value="é" raw="\"é\""
```

## prints {"mode":"beautify"}: code

```
let x = 1;
let after = "é";
```

## prints {"mode":"minify"}: code

```
let x=1;let after="é";
```

## prints {"mode":"copy"}: code

```
let x         = 1;
;                  
;                         
let after = "é";

```

## writes TypeScript's nodes: tree

```
Program[0,83] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="let"
    declarations: VariableDeclarator[4,17]
      id: Identifier[4,13] name="x"
        typeAnnotation: TSTypeAnnotation[5,13]
          typeAnnotation: TSLiteralType[7,13]
            literal: Literal[7,13] value="é😀日" raw="\"é😀日\""
      init: Literal[16,17] value=1 raw="1"
  body[1]: TSTypeAliasDeclaration[19,38]
    id: Identifier[24,31] name="Ünïcödé"
    typeAnnotation: TSLiteralType[34,37]
      literal: Literal[34,37] value="ä" raw="\"ä\""
  body[2]: TSInterfaceDeclaration[39,65]
    id: Identifier[49,51] name="名前"
    body: TSInterfaceBody[52,65]
      body: TSPropertySignature[54,63]
        key: Identifier[54,55] name="値"
        typeAnnotation: TSTypeAnnotation[55,63]
          typeAnnotation: TSStringKeyword[57,63]
  body[3]: VariableDeclaration[66,82] kind="let"
    declarations: VariableDeclarator[70,81]
      id: Identifier[70,75] name="after"
      init: Literal[78,81] value="é" raw="\"é\""
```

## prints {"typescript":true,"mode":"beautify"}: code

```
let x: "é😀日" = 1;
type Ünïcödé = "ä";
interface 名前 {
  "値": string;
}
let after = "é";
```

## prints {"typescript":true,"mode":"minify"}: code

```
let x:"é😀日"=1;type Ünïcödé="ä";interface 名前{"値":string}let after="é";
```
