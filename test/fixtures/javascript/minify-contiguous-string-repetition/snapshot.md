## tokenizes: tokens

```
function[9,17] name[18,21] ([21,22] name[22,23] )[23,24] {[25,26] const[39,44] name[45,50] =[51,52] num[53,54] ;[54,55] name[68,75] .[75,76] name[76,79] ([79,80] num[80,81] |[82,83] name[84,89] )[89,90] ;[90,91] name[104,111] .[111,112] name[112,115] ([115,116] name[116,121] +/-[122,123] num[124,125] )[125,126] ;[126,127] name[140,147] .[147,148] name[148,151] ([151,152] name[152,157] )[157,158] ;[158,159] name[172,179] .[179,180] name[180,183] ([183,184] name[184,185] &[186,187] name[188,193] )[193,194] ;[194,195] }[204,205] function[214,222] name[223,226] ([226,227] )[227,228] {[229,230] const[243,248] name[249,250] =[251,252] string[253,275|254,274]="01234567890123456789" ;[275,276] name[289,296] .[296,297] name[297,300] ([300,301] name[301,302] +/-[303,304] name[305,306] +/-[307,308] name[309,310] +/-[311,312] name[313,314] +/-[315,316] name[317,318] )[318,319] ;[319,320] const[334,339] name[340,348] =[349,350] string[351,356|352,355]="abc" ;[356,357] name[370,377] .[377,378] name[378,381] ([381,382] name[382,390] +/-[391,392] name[393,401] +/-[402,403] name[404,412] +/-[413,414] name[415,423] +/-[424,425] name[426,434] )[434,435] ;[435,436] }[445,446] end=451
```

## parses: tree

```
Program[0,451] sourceType="module"
  body[0]: FunctionDeclaration[9,205]
    id: Identifier[18,21] name="foo"
    params: Identifier[22,23] name="a"
    body: BlockStatement[25,205]
      body[0]: VariableDeclaration[39,55] kind="const"
        declarations: VariableDeclarator[45,54]
          id: Identifier[45,50] name="VALUE"
          init: Literal[53,54] value=1 raw="1"
      body[1]: ExpressionStatement[68,91]
        expression: CallExpression[68,90]
          callee: MemberExpression[68,79]
            object: Identifier[68,75] name="console"
            property: Identifier[76,79] name="log"
          arguments: BinaryExpression[80,89] operator="|"
            left: Literal[80,81] value=2 raw="2"
            right: Identifier[84,89] name="VALUE"
      body[2]: ExpressionStatement[104,127]
        expression: CallExpression[104,126]
          callee: MemberExpression[104,115]
            object: Identifier[104,111] name="console"
            property: Identifier[112,115] name="log"
          arguments: BinaryExpression[116,125] operator="+"
            left: Identifier[116,121] name="VALUE"
            right: Literal[124,125] value=1 raw="1"
      body[3]: ExpressionStatement[140,159]
        expression: CallExpression[140,158]
          callee: MemberExpression[140,151]
            object: Identifier[140,147] name="console"
            property: Identifier[148,151] name="log"
          arguments: Identifier[152,157] name="VALUE"
      body[4]: ExpressionStatement[172,195]
        expression: CallExpression[172,194]
          callee: MemberExpression[172,183]
            object: Identifier[172,179] name="console"
            property: Identifier[180,183] name="log"
          arguments: BinaryExpression[184,193] operator="&"
            left: Identifier[184,185] name="a"
            right: Identifier[188,193] name="VALUE"
  body[1]: FunctionDeclaration[214,446]
    id: Identifier[223,226] name="bar"
    body: BlockStatement[229,446]
      body[0]: VariableDeclaration[243,276] kind="const"
        declarations: VariableDeclarator[249,275]
          id: Identifier[249,250] name="s"
          init: Literal[253,275] value="01234567890123456789" raw="\"01234567890123456789\""
      body[1]: ExpressionStatement[289,320]
        expression: CallExpression[289,319]
          callee: MemberExpression[289,300]
            object: Identifier[289,296] name="console"
            property: Identifier[297,300] name="log"
          arguments: BinaryExpression[301,318] operator="+"
            left: BinaryExpression[301,314] operator="+"
              left: BinaryExpression[301,310] operator="+"
                left: BinaryExpression[301,306] operator="+"
                  left: Identifier[301,302] name="s"
                  right: Identifier[305,306] name="s"
                right: Identifier[309,310] name="s"
              right: Identifier[313,314] name="s"
            right: Identifier[317,318] name="s"
      body[2]: VariableDeclaration[334,357] kind="const"
        declarations: VariableDeclarator[340,356]
          id: Identifier[340,348] name="CONSTANT"
          init: Literal[351,356] value="abc" raw="\"abc\""
      body[3]: ExpressionStatement[370,436]
        expression: CallExpression[370,435]
          callee: MemberExpression[370,381]
            object: Identifier[370,377] name="console"
            property: Identifier[378,381] name="log"
          arguments: BinaryExpression[382,434] operator="+"
            left: BinaryExpression[382,423] operator="+"
              left: BinaryExpression[382,412] operator="+"
                left: BinaryExpression[382,401] operator="+"
                  left: Identifier[382,390] name="CONSTANT"
                  right: Identifier[393,401] name="CONSTANT"
                right: Identifier[404,412] name="CONSTANT"
              right: Identifier[415,423] name="CONSTANT"
            right: Identifier[426,434] name="CONSTANT"
```

## prints {"mode":"beautify"}: code

```
function foo(a) {
  const VALUE = 1;
  console.log(2 | VALUE);
  console.log(VALUE + 1);
  console.log(VALUE);
  console.log(a & VALUE);
}
function bar() {
  const s = "01234567890123456789";
  console.log(s + s + s + s + s);

  const CONSTANT = "abc";
  console.log(CONSTANT + CONSTANT + CONSTANT + CONSTANT + CONSTANT);
}
```

## prints {"mode":"minify"}: code

```
function foo(a){const VALUE=1;console.log(2|VALUE);console.log(VALUE+1);console.log(VALUE);console.log(a&VALUE)}function bar(){const s="01234567890123456789";console.log(s+s+s+s+s);const CONSTANT="abc";console.log(CONSTANT+CONSTANT+CONSTANT+CONSTANT+CONSTANT)}
```

## prints {"compress":{"defaults":false,"evaluate":true,"booleans":true,"comparisons":true,"dead_code":true,"conditionals":true,"side_effects":true,"unused":true,"hoist_funs":true,"if_return":true,"join_vars":true,"sequences":false,"collapse_vars":false,"reduce_funcs":true,"reduce_vars":true},"mangle":false,"mode":"minify"}: code

```
function foo(a){console.log(3);console.log(2);console.log(1);console.log(a&1)}function bar(){console.log("0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789");console.log("abcabcabcabcabc")}
```

## prints {"mode":"copy"}: code

```

        function foo(a) {
            const VALUE = 1;
            console.log(2 | VALUE);
            console.log(VALUE + 1);
            console.log(VALUE);
            console.log(a & VALUE);
        }
        function bar() {
            const s = "01234567890123456789";
            console.log(s + s + s + s + s);

            const CONSTANT = "abc";
            console.log(CONSTANT + CONSTANT + CONSTANT + CONSTANT + CONSTANT);
        }
    
```
