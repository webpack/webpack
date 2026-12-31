## blanks: code

```
let x /* before */                  /* after */ = 1;
function f(/* a */ a                 /* c */) /* d */               /* f */ {}
// interface comment
;              // trailing
/** doc */
;          

```

## tokenizes: tokens

```
name[0,3] name[4,5] comment[6,18|8,16|6,8]/* comment[36,47|38,45|36,38]/* =[48,49] num[50,51] ;[51,52] function[53,61] name[62,63] ([63,64] comment[64,71|66,69|64,66]/* name[72,73] comment[90,97|92,95|90,92]/* )[97,98] comment[99,106|101,104|99,101]/* comment[121,128|123,126|121,123]/* {[129,130] }[130,131] comment[132,152|134,152|132,134]// ;[153,154] comment[168,179|170,179|168,170]// comment[180,190|182,188|180,182]/* ;[191,192] end=203
```

## parses: tree

```
Program[0,203] sourceType="module"
  body[0]: VariableDeclaration[0,52] kind="let"
    declarations: VariableDeclarator[4,51]
      id: Identifier[4,5] name="x"
      init: Literal[50,51] value=1 raw="1"
  body[1]: FunctionDeclaration[53,131]
    id: Identifier[62,63] name="f"
    params: Identifier[72,73] name="a"
    body: BlockStatement[129,131]
```

## prints {"mode":"beautify"}: code

```
let x = 1;
function f(a) {}
```

## prints {"mode":"minify"}: code

```
let x=1;function f(a){}
```

## prints {"mode":"copy"}: code

```
let x /* before */                  /* after */ = 1;
function f(/* a */ a                 /* c */) /* d */               /* f */ {}
// interface comment
;              // trailing
/** doc */
;          

```

## writes TypeScript's nodes: tree

```
Program[0,203] sourceType="module"
  body[0]: VariableDeclaration[0,52] kind="let"
    declarations: VariableDeclarator[4,51]
      id: Identifier[4,35] name="x"
        typeAnnotation: TSTypeAnnotation[19,35]
          typeAnnotation: TSTypeReference[34,35]
            typeName: Identifier[34,35] name="T"
      init: Literal[50,51] value=1 raw="1"
  body[1]: FunctionDeclaration[53,131]
    id: Identifier[62,63] name="f"
    params: Identifier[72,89] name="a"
      typeAnnotation: TSTypeAnnotation[73,89]
        typeAnnotation: TSNumberKeyword[83,89]
    returnType: TSTypeAnnotation[106,120]
      typeAnnotation: TSVoidKeyword[116,120]
    body: BlockStatement[129,131]
  body[2]: TSInterfaceDeclaration[153,167]
    id: Identifier[163,164] name="I"
    body: TSInterfaceBody[165,167]
  body[3]: TSTypeAliasDeclaration[191,202]
    id: Identifier[196,197] name="T"
    typeAnnotation: TSLiteralType[200,201]
      literal: Literal[200,201] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
let x: T = 1;
function f(a: number): void {}
interface I {}
type T = 1;
```

## prints {"typescript":true,"mode":"minify"}: code

```
let x:T=1;function f(a:number):void{}interface I{}type T=1;
```
