## tokenizes: tokens

```
name[0,3] name[4,10] =[11,12] comment[13,23|15,23|13,15]// {[24,25] name[28,31] :[31,32] string[33,40|34,39]="value" }[41,42] name[44,47] name[48,53] =[54,55] comment[56,66|58,66|56,58]// [[67,68] string[71,78|72,77]="value" ][79,80] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body[0]: VariableDeclaration[0,42] kind="let"
    declarations: VariableDeclarator[4,42]
      id: Identifier[4,10] name="object"
      init: ObjectExpression[24,42]
        properties: Property[28,40] kind="init"
          key: Identifier[28,31] name="key"
          value: Literal[33,40] value="value" raw="'value'"
  body[1]: VariableDeclaration[44,80] kind="let"
    declarations: VariableDeclarator[48,80]
      id: Identifier[48,53] name="array"
      init: ArrayExpression[67,80]
        elements: Literal[71,78] value="value" raw="'value'"
```

## prints {"mode":"beautify"}: code

```
let object = {
  key: "value",
};

let array = ["value"];
```

## prints {"mode":"minify"}: code

```
let object={key:"value"};let array=["value"];
```

## prints {"mode":"copy"}: code

```
let object = // Comment
{
  key: 'value'
}

let array = // Comment
[
  'value'
]

```
