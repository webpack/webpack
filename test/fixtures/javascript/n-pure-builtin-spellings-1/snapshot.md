## tokenizes: tokens

```
comment[0,92|2,92|0,2]// name[93,99] [[99,100] string[100,106|101,105]="keys" ][106,107] ([107,108] {[108,109] }[109,110] )[110,111] ;[111,112] name[113,117] .[117,118] name[118,123] ([123,124] num[124,127]=10n )[127,128] ;[128,129] name[130,131] =[132,133] name[134,140] [[140,141] string[141,147|142,146]="keys" ][147,148] ([148,149] {[149,150] name[151,152] :[152,153] num[154,155] }[156,157] )[157,158] ;[158,159] comment[160,219|162,219|160,162]// name[220,226] [[226,227] name[227,228] ][228,229] ([229,230] {[230,231] }[231,232] )[232,233] ;[233,234] name[235,240] ([240,241] num[241,244]=10n )[244,245] ;[245,246] end=247
```

## parses: tree

```
Program[0,247] sourceType="module"
  body[0]: ExpressionStatement[93,112]
    expression: CallExpression[93,111]
      callee: MemberExpression[93,107] computed
        object: Identifier[93,99] name="Object"
        property: Literal[100,106] value="keys" raw="\"keys\""
      arguments: ObjectExpression[108,110]
  body[1]: ExpressionStatement[113,129]
    expression: CallExpression[113,128]
      callee: MemberExpression[113,123]
        object: Identifier[113,117] name="Date"
        property: Identifier[118,123] name="parse"
      arguments: Literal[124,127] value=10n raw="10n"
  body[2]: ExpressionStatement[130,159]
    expression: AssignmentExpression[130,158] operator="="
      left: Identifier[130,131] name="x"
      right: CallExpression[134,158]
        callee: MemberExpression[134,148] computed
          object: Identifier[134,140] name="Object"
          property: Literal[141,147] value="keys" raw="\"keys\""
        arguments: ObjectExpression[149,157]
          properties: Property[151,155] kind="init"
            key: Identifier[151,152] name="a"
            value: Literal[154,155] value=1 raw="1"
  body[3]: ExpressionStatement[220,234]
    expression: CallExpression[220,233]
      callee: MemberExpression[220,229] computed
        object: Identifier[220,226] name="Object"
        property: Identifier[227,228] name="k"
      arguments: ObjectExpression[230,232]
  body[4]: ExpressionStatement[235,246]
    expression: CallExpression[235,245]
      callee: Identifier[235,240] name="isNaN"
      arguments: Literal[241,244] value=10n raw="10n"
```

## prints {"mode":"beautify"}: code

```
Object["keys"]({});
Date.parse(10n);
x = Object["keys"]({ a: 1 });
Object[k]({});
isNaN(10n);
```

## prints {"mode":"minify"}: code

```
Object["keys"]({});Date.parse(10n);x=Object["keys"]({a:1});Object[k]({});isNaN(10n);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
x=["a"],Object[k]({}),isNaN(10n);
```

## prints {"mode":"copy"}: code

```
// `Object["keys"]` is the method `Object.keys` is; `Date.parse` reads a BigInt as a string.
Object["keys"]({});
Date.parse(10n);
x = Object["keys"]({ a: 1 });
// Computed by a name, or a BigInt read as a number, stays.
Object[k]({});
isNaN(10n);

```
