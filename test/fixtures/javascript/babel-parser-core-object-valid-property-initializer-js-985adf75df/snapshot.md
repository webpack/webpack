## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] {[12,13] name[16,19] =[20,21] num[22,25] ,[25,26] name[29,32] :[32,33] name[34,35] =[36,37] num[38,41] ,[41,42] }[43,44] =[45,46] {[47,48] name[49,52] :[52,53] num[54,56] ,[56,57] name[58,61] :[61,62] num[63,65] }[66,67] ;[67,68] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body: VariableDeclaration[0,68] kind="const"
    declarations: VariableDeclarator[6,67]
      id: Identifier[6,9] name="obj"
      init: AssignmentExpression[12,67] operator="="
        left: ObjectPattern[12,44]
          properties[0]: Property[16,25] shorthand kind="init"
            key: Identifier[16,19] name="foo"
            value: AssignmentPattern[16,25]
              left: Identifier[16,19] name="foo"
              right: Literal[22,25] value=123 raw="123"
          properties[1]: Property[29,41] kind="init"
            key: Identifier[29,32] name="bar"
            value: AssignmentPattern[34,41]
              left: Identifier[34,35] name="x"
              right: Literal[38,41] value=123 raw="123"
        right: ObjectExpression[47,67]
          properties[0]: Property[49,56] kind="init"
            key: Identifier[49,52] name="foo"
            value: Literal[54,56] value=24 raw="24"
          properties[1]: Property[58,65] kind="init"
            key: Identifier[58,61] name="bar"
            value: Literal[63,65] value=45 raw="45"
```

## prints {"mode":"beautify"}: code

```
const obj = ({ foo = 123, bar: x = 123 } = { foo: 24, bar: 45 });
```

## prints {"mode":"minify"}: code

```
const obj=({foo=123,bar:x=123}={foo:24,bar:45});
```

## prints {"mode":"copy"}: code

```
const obj = {
  foo = 123,
  bar: x = 123,
} = { foo: 24, bar: 45 };

```
