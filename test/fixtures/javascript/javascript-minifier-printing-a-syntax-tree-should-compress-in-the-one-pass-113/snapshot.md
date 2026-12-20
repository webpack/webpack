## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] string[15,27|16,26]="use strict" ;[27,28] num[29,30] ,[30,31] num[32,33] ;[33,34] name[35,39] .[39,40] name[40,42] ;[42,43] name[44,45] ;[45,46] string[47,50|48,49]="x" +/-[51,52] num[53,54] ;[54,55] name[56,57] .[57,58] name[58,59] ;[59,60] name[61,62] ;[62,63] comment[64,72|66,70|64,66]/* num[73,74] ;[74,75] try[76,79] {[80,81] name[82,88] }[89,90] catch[91,96] ([97,98] name[98,99] )[99,100] {[101,102] }[102,103] }[104,105] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body: FunctionDeclaration[0,105]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,105]
      body[0]: ExpressionStatement[15,28] directive="use strict"
        expression: Literal[15,27] value="use strict" raw="\"use strict\""
      body[1]: ExpressionStatement[29,34]
        expression: SequenceExpression[29,33]
          expressions[0]: Literal[29,30] value=1 raw="1"
          expressions[1]: Literal[32,33] value=2 raw="2"
      body[2]: ExpressionStatement[35,43]
        expression: MemberExpression[35,42]
          object: Identifier[35,39] name="Math"
          property: Identifier[40,42] name="PI"
      body[3]: ExpressionStatement[44,46]
        expression: Identifier[44,45] name="a"
      body[4]: ExpressionStatement[47,55]
        expression: BinaryExpression[47,54] operator="+"
          left: Literal[47,50] value="x" raw="\"x\""
          right: Literal[53,54] value=1 raw="1"
      body[5]: ExpressionStatement[56,60]
        expression: MemberExpression[56,59]
          object: Identifier[56,57] name="a"
          property: Identifier[58,59] name="b"
      body[6]: ExpressionStatement[61,63]
        expression: Identifier[61,62] name="g"
      body[7]: ExpressionStatement[73,75]
        expression: Literal[73,74] value=3 raw="3"
      body[8]: TryStatement[76,103]
        block: BlockStatement[80,90]
          body: ExpressionStatement[82,88]
            expression: Identifier[82,88] name="window"
        handler: CatchClause[91,103]
          param: Identifier[98,99] name="e"
          body: BlockStatement[101,103]
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  "use strict";
  1, 2;
  Math.PI;
  a;
  "x" + 1;
  a.b;
  g;
  3;
  try {
    window;
  } catch (e) {}
}
```

## prints {"mode":"minify"}: code

```
function f(a){"use strict";1,2;Math.PI;a;"x"+1;a.b;g;3;try{window}catch(e){}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(t){"use strict";t.b;g;/*! c */try{window}catch(t){}}
```

## prints {"mode":"copy"}: code

```
function f(a){ "use strict"; 1, 2; Math.PI; a; "x" + 1; a.b; g; /*! c */ 3; try { window } catch (e) {} }
```
