## blanks: code

```
const value = `outer ${inner          } text`;
const typed = tag              `template`;
let annotated                = `x-${1}`;

```

## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] `[14,15] template[15,21] ${[21,23] name[23,28] }[38,39] template[39,44] `[44,45] ;[45,46] const[47,52] name[53,58] =[59,60] name[61,64] `[78,79] template[79,87] `[87,88] ;[88,89] name[90,93] name[94,103] =[119,120] `[121,122] template[122,124] ${[124,126] num[126,127] }[127,128] template[128,128] `[128,129] ;[129,130] end=131
```

## parses: tree

```
Program[0,131] sourceType="module"
  body[0]: VariableDeclaration[0,46] kind="const"
    declarations: VariableDeclarator[6,45]
      id: Identifier[6,11] name="value"
      init: TemplateLiteral[14,45]
        quasis[0]: TemplateElement[15,21] value={"raw":"outer ","cooked":"outer "}
        quasis[1]: TemplateElement[39,44] value={"raw":" text","cooked":" text"} tail
        expressions: Identifier[23,28] name="inner"
  body[1]: VariableDeclaration[47,89] kind="const"
    declarations: VariableDeclarator[53,88]
      id: Identifier[53,58] name="typed"
      init: TaggedTemplateExpression[61,88]
        tag: Identifier[61,64] name="tag"
        quasi: TemplateLiteral[78,88]
          quasis: TemplateElement[79,87] value={"raw":"template","cooked":"template"} tail
  body[2]: VariableDeclaration[90,130] kind="let"
    declarations: VariableDeclarator[94,129]
      id: Identifier[94,103] name="annotated"
      init: TemplateLiteral[121,129]
        quasis[0]: TemplateElement[122,124] value={"raw":"x-","cooked":"x-"}
        quasis[1]: TemplateElement[128,128] value={"raw":"","cooked":""} tail
        expressions: Literal[126,127] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const value = `outer ${inner} text`;
const typed = tag`template`;
let annotated = `x-${1}`;
```

## prints {"mode":"minify"}: code

```
const value=`outer ${inner} text`;const typed=tag`template`;let annotated=`x-${1}`;
```

## prints {"mode":"copy"}: code

```
const value = `outer ${inner          } text`;
const typed = tag              `template`;
let annotated                = `x-${1}`;

```

## writes TypeScript's nodes: tree

```
Program[0,131] sourceType="module"
  body[0]: VariableDeclaration[0,46] kind="const"
    declarations: VariableDeclarator[6,45]
      id: Identifier[6,11] name="value"
      init: TemplateLiteral[14,45]
        quasis[0]: TemplateElement[15,21] value={"raw":"outer ","cooked":"outer "}
        quasis[1]: TemplateElement[39,44] value={"raw":" text","cooked":" text"} tail
        expressions: TSAsExpression[23,38]
          expression: Identifier[23,28] name="inner"
          typeAnnotation: TSStringKeyword[32,38]
  body[1]: VariableDeclaration[47,89] kind="const"
    declarations: VariableDeclarator[53,88]
      id: Identifier[53,58] name="typed"
      init: TaggedTemplateExpression[61,88]
        tag: Identifier[61,64] name="tag"
        typeArguments: TSTypeParameterInstantiation[64,78]
          params: TSTemplateLiteralType[65,77]
            quasis[0]: TemplateElement[66,67] value={"raw":"a","cooked":"a"}
            quasis[1]: TemplateElement[76,76] value={"raw":"","cooked":""} tail
            types: TSStringKeyword[69,75]
        quasi: TemplateLiteral[78,88]
          quasis: TemplateElement[79,87] value={"raw":"template","cooked":"template"} tail
  body[2]: VariableDeclaration[90,130] kind="let"
    declarations: VariableDeclarator[94,129]
      id: Identifier[94,118] name="annotated"
        typeAnnotation: TSTypeAnnotation[103,118]
          typeAnnotation: TSTemplateLiteralType[105,118]
            quasis[0]: TemplateElement[106,108] value={"raw":"x-","cooked":"x-"}
            quasis[1]: TemplateElement[117,117] value={"raw":"","cooked":""} tail
            types: TSNumberKeyword[110,116]
      init: TemplateLiteral[121,129]
        quasis[0]: TemplateElement[122,124] value={"raw":"x-","cooked":"x-"}
        quasis[1]: TemplateElement[128,128] value={"raw":"","cooked":""} tail
        expressions: Literal[126,127] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const value = `outer ${inner as string} text`;
const typed = tag<`a${string}`>`template`;
let annotated: `x-${number}` = `x-${1}`;
```

## prints {"typescript":true,"mode":"minify"}: code

```
const value=`outer ${inner as string} text`;const typed=tag<`a${string}`>`template`;let annotated:`x-${number}`=`x-${1}`;
```
