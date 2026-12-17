## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([10,11] name[11,17] ,[17,18] name[19,25] ,[25,26] name[27,33] )[33,34] =>[35,37] {[38,39] }[39,40] name[42,43] ([43,44] string[44,51|45,50]="value" ,[51,52] string[53,61|54,60]="value2" ,[61,62] string[63,71|64,70]="value3" )[71,72] ;[72,73] name[75,76] ([76,77] string[80,94|81,93]="a-long-value" ,[94,95] string[98,126|99,125]="a-really-really-long-value" ,[126,127] string[130,165|131,164]="a-really-really-really-long-value" ,[165,166] )[167,168] ;[168,169] name[171,172] ([172,173] string[173,180|174,179]="value" ,[180,181] string[182,190|183,189]="value2" ,[190,191] name[192,193] ([193,194] string[194,213|195,212]="long-nested-value" ,[213,214] string[215,235|216,234]="long-nested-value2" ,[235,236] string[237,257|238,256]="long-nested-value3" )[257,258] )[258,259] ;[259,260] name[262,263] .[263,264] name[264,265] ([265,266] )[266,267] .[267,268] name[268,269] ([269,270] {[273,274] name[279,280] ,[280,281] }[284,285] ,[285,286] ([289,290] )[290,291] =>[292,294] {[295,296] }[296,297] )[298,299] ;[299,300] end=301
```

## parses: tree

```
Program[0,301] sourceType="module"
  body[0]: VariableDeclaration[0,40] kind="const"
    declarations: VariableDeclarator[6,40]
      id: Identifier[6,7] name="a"
      init: ArrowFunctionExpression[10,40]
        params[0]: Identifier[11,17] name="param1"
        params[1]: Identifier[19,25] name="param2"
        params[2]: Identifier[27,33] name="param3"
        body: BlockStatement[38,40]
  body[1]: ExpressionStatement[42,73]
    expression: CallExpression[42,72]
      callee: Identifier[42,43] name="a"
      arguments[0]: Literal[44,51] value="value" raw="'value'"
      arguments[1]: Literal[53,61] value="value2" raw="'value2'"
      arguments[2]: Literal[63,71] value="value3" raw="'value3'"
  body[2]: ExpressionStatement[75,169]
    expression: CallExpression[75,168]
      callee: Identifier[75,76] name="a"
      arguments[0]: Literal[80,94] value="a-long-value" raw="'a-long-value'"
      arguments[1]: Literal[98,126] value="a-really-really-long-value" raw="'a-really-really-long-value'"
      arguments[2]: Literal[130,165] value="a-really-really-really-long-value" raw="'a-really-really-really-long-value'"
  body[3]: ExpressionStatement[171,260]
    expression: CallExpression[171,259]
      callee: Identifier[171,172] name="a"
      arguments[0]: Literal[173,180] value="value" raw="'value'"
      arguments[1]: Literal[182,190] value="value2" raw="'value2'"
      arguments[2]: CallExpression[192,258]
        callee: Identifier[192,193] name="a"
        arguments[0]: Literal[194,213] value="long-nested-value" raw="'long-nested-value'"
        arguments[1]: Literal[215,235] value="long-nested-value2" raw="'long-nested-value2'"
        arguments[2]: Literal[237,257] value="long-nested-value3" raw="'long-nested-value3'"
  body[4]: ExpressionStatement[262,300]
    expression: CallExpression[262,299]
      callee: MemberExpression[262,269]
        object: CallExpression[262,267]
          callee: MemberExpression[262,265]
            object: Identifier[262,263] name="a"
            property: Identifier[264,265] name="b"
        property: Identifier[268,269] name="c"
      arguments[0]: ObjectExpression[273,285]
        properties: Property[279,280] shorthand kind="init"
          key: Identifier[279,280] name="d"
          value: Identifier[279,280] name="d"
      arguments[1]: ArrowFunctionExpression[289,297]
        body: BlockStatement[295,297]
```

## prints {"mode":"beautify"}: code

```
const a = (param1, param2, param3) => {};

a("value", "value2", "value3");

a(
  "a-long-value",
  "a-really-really-long-value",
  "a-really-really-really-long-value"
);

a(
  "value",
  "value2",
  a("long-nested-value", "long-nested-value2", "long-nested-value3")
);

a.b().c(
  {
    d: d,
  },
  () => {}
);
```

## prints {"mode":"minify"}: code

```
const a=(param1,param2,param3)=>{};a("value","value2","value3");a("a-long-value","a-really-really-long-value","a-really-really-really-long-value");a("value","value2",a("long-nested-value","long-nested-value2","long-nested-value3"));a.b().c({d:d},()=>{});
```

## prints {"mode":"copy"}: code

```
const a = (param1, param2, param3) => {}

a('value', 'value2', 'value3');

a(
  'a-long-value',
  'a-really-really-long-value',
  'a-really-really-really-long-value',
);

a('value', 'value2', a('long-nested-value', 'long-nested-value2', 'long-nested-value3'));

a.b().c(
  {
    d,
  },
  () => {}
);

```
