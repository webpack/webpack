## tokenizes: tokens

```
comment[0,34|2,32|0,2]/* ([35,36] {[36,37] }[37,38] )[38,39] .[39,40] name[40,43] .[43,44] name[44,51] ([51,52] name[52,59] )[59,60] ;[60,61] comment[63,67|65,67|63,65]// comment[69,103|71,101|69,71]/* ([105,106] {[106,107] }[107,108] )[108,109] .[109,110] name[110,113] .[113,114] name[114,121] ([121,122] name[122,129] )[129,130] ;[130,131] comment[133,167|135,165|133,135]/* ([169,170] name[170,173] .[173,174] name[174,177] .[177,178] name[178,185] ([185,186] name[186,193] )[193,194] )[194,195] ;[195,196] comment[198,232|200,230|198,200]/* comment[234,238|236,238|234,236]// ([239,240] {[240,241] }[241,242] )[242,243] .[243,244] name[244,247] .[247,248] name[248,255] ([255,256] name[256,263] )[263,264] ;[264,265] end=266
```

## parses: tree

```
Program[0,266] sourceType="module"
  body[0]: ExpressionStatement[35,61]
    expression: CallExpression[35,60]
      callee: MemberExpression[35,51]
        object: MemberExpression[35,43]
          object: ObjectExpression[36,38]
          property: Identifier[40,43] name="bar"
        property: Identifier[44,51] name="forEach"
      arguments: Identifier[52,59] name="doStuff"
  body[1]: ExpressionStatement[105,131]
    expression: CallExpression[105,130]
      callee: MemberExpression[105,121]
        object: MemberExpression[105,113]
          object: ObjectExpression[106,108]
          property: Identifier[110,113] name="bar"
        property: Identifier[114,121] name="forEach"
      arguments: Identifier[122,129] name="doStuff"
  body[2]: ExpressionStatement[169,196]
    expression: CallExpression[170,194]
      callee: MemberExpression[170,185]
        object: MemberExpression[170,177]
          object: Identifier[170,173] name="foo"
          property: Identifier[174,177] name="bar"
        property: Identifier[178,185] name="forEach"
      arguments: Identifier[186,193] name="doStuff"
  body[3]: ExpressionStatement[239,265]
    expression: CallExpression[239,264]
      callee: MemberExpression[239,255]
        object: MemberExpression[239,247]
          object: ObjectExpression[240,242]
          property: Identifier[244,247] name="bar"
        property: Identifier[248,255] name="forEach"
      arguments: Identifier[256,263] name="doStuff"
```

## prints {"mode":"beautify"}: code

```
({}).bar.forEach(doStuff);
({}).bar.forEach(doStuff);
foo.bar.forEach(doStuff);
({}).bar.forEach(doStuff);
```

## prints {"mode":"minify"}: code

```
({}).bar.forEach(doStuff);({}).bar.forEach(doStuff);foo.bar.forEach(doStuff);({}).bar.forEach(doStuff);
```

## prints {"mode":"copy"}: code

```
/**
@type {{
  bar: string[]
}}
*/
({}).bar.forEach(doStuff);

// 1

/**
@type {{
  bar: string[]
}}
*/

({}).bar.forEach(doStuff);

/**
@type {{
  bar: string[]
}}
*/

(foo.bar.forEach(doStuff));

/**
@type {{
  bar: string[]
}}
*/

// 2
({}).bar.forEach(doStuff);

```
