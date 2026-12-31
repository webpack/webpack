## blanks: code

```
;                                 
;                                                                     
let l                              = p;

```

## writes TypeScript's nodes: tree

```
Program[0,146] sourceType="module"
  body[0]: TSTypeAliasDeclaration[0,34]
    id: Identifier[5,6] name="A"
    typeAnnotation: TSFunctionType[9,33]
      params: ObjectPattern[10,24]
        properties: Property[12,22] shorthand kind="init"
          key: Identifier[12,13] name="b"
          value: AssignmentPattern[12,22]
            left: Identifier[12,13] name="b"
            right: TemplateLiteral[16,22]
              quasis[0]: TemplateElement[17,17] value={"raw":"","cooked":""}
              quasis[1]: TemplateElement[21,21] value={"raw":"","cooked":""} tail
              expressions: Literal[19,20] value=0 raw="0"
      returnType: TSTypeAnnotation[26,33]
        typeAnnotation: TSVoidKeyword[29,33]
  body[1]: TSTypeAliasDeclaration[35,105]
    id: Identifier[40,41] name="C"
    typeAnnotation: TSFunctionType[44,104]
      params[0]: ArrayPattern[45,65]
        elements: AssignmentPattern[46,64]
          left: Identifier[46,47] name="d"
          right: TemplateLiteral[50,64]
            quasis[0]: TemplateElement[51,52] value={"raw":"e","cooked":"e"}
            quasis[1]: TemplateElement[62,63] value={"raw":"f","cooked":"f"} tail
            expressions: TemplateLiteral[54,61]
              quasis[0]: TemplateElement[55,56] value={"raw":")","cooked":")"}
              quasis[1]: TemplateElement[60,60] value={"raw":"","cooked":""} tail
              expressions: Literal[58,59] value=1 raw="1"
      params[1]: ObjectPattern[67,98]
        properties: Property[69,93] kind="init"
          key: Identifier[69,70] name="g"
          value: AssignmentPattern[72,93]
            left: Identifier[72,73] name="h"
            right: BinaryExpression[76,93] operator="+"
              left: TemplateLiteral[76,89]
                quasis[0]: TemplateElement[77,77] value={"raw":"","cooked":""}
                quasis[1]: TemplateElement[88,88] value={"raw":"","cooked":""} tail
                expressions: ObjectExpression[79,87]
                  properties: Property[81,85] kind="init"
                    key: Identifier[81,82] name="i"
                    value: Literal[84,85] value=1 raw="1"
              right: Literal[92,93] value=2 raw="2"
        typeAnnotation: TSTypeAnnotation[95,98]
          typeAnnotation: TSTypeReference[97,98]
            typeName: Identifier[97,98] name="j"
      returnType: TSTypeAnnotation[100,104]
        typeAnnotation: TSTypeReference[103,104]
          typeName: Identifier[103,104] name="k"
  body[2]: VariableDeclaration[106,145] kind="let"
    declarations: VariableDeclarator[110,144]
      id: Identifier[110,140] name="l"
        typeAnnotation: TSTypeAnnotation[111,140]
          typeAnnotation: TSFunctionType[113,140]
            params: ObjectPattern[114,131]
              properties: Property[116,126] shorthand kind="init"
                key: Identifier[116,117] name="m"
                value: AssignmentPattern[116,126]
                  left: Identifier[116,117] name="m"
                  right: TemplateLiteral[120,126]
                    quasis[0]: TemplateElement[121,121] value={"raw":"","cooked":""}
                    quasis[1]: TemplateElement[125,125] value={"raw":"","cooked":""} tail
                    expressions: Identifier[123,124] name="n"
              typeAnnotation: TSTypeAnnotation[128,131]
                typeAnnotation: TSTypeReference[130,131]
                  typeName: Identifier[130,131] name="o"
            returnType: TSTypeAnnotation[133,140]
              typeAnnotation: TSVoidKeyword[136,140]
      init: Identifier[143,144] name="p"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
type A = ({ b = `${0}` }) => void;
type C = ([d = `e${`)${1}`}f`], { g: h = `${{ i: 1 }}` + 2 }: j) => k;
let l: ({ m = `${n}` }: o) => void = p;
```

## prints {"typescript":true,"mode":"minify"}: code

```
type A=({b=`${0}`})=>void;type C=([d=`e${`)${1}`}f`],{g:h=`${{i:1}}`+2}:j)=>k;let l:({m=`${n}`}:o)=>void=p;
```

## tokenizes: tokens

```
;[0,1] ;[35,36] name[106,109] name[110,111] =[141,142] name[143,144] ;[144,145] end=146
```

## parses: tree

```
Program[0,146] sourceType="module"
  body: VariableDeclaration[106,145] kind="let"
    declarations: VariableDeclarator[110,144]
      id: Identifier[110,111] name="l"
      init: Identifier[143,144] name="p"
```

## prints {"mode":"beautify"}: code

```
let l = p;
```

## prints {"mode":"minify"}: code

```
let l=p;
```

## prints {"mode":"copy"}: code

```
;                                 
;                                                                     
let l                              = p;

```
