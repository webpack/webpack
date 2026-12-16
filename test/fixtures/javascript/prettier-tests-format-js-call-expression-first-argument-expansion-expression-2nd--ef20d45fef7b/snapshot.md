## tokenizes: tokens

```
name[0,4] ([4,5] function[8,16] ([16,17] )[17,18] {[19,20] return[25,31] num[32,33] ;[33,34] }[37,38] ,[38,39] num[42,58]=200000000000n *[59,60] name[61,89] )[90,91] ;[91,92] name[94,98] ([98,99] function[102,110] ([110,111] )[111,112] {[113,114] return[119,125] num[126,127] ;[127,128] }[131,132] ,[132,133] num[136,152]=200000000000n *[153,154] name[155,183] /[184,185] name[186,215] )[216,217] ;[217,218] name[220,224] ([224,225] function[228,236] ([236,237] )[237,238] {[239,240] return[245,251] num[252,253] ;[253,254] }[257,258] ,[258,259] name[262,290] =[291,292] name[293,322] =[323,324] num[325,341]=200000000000n )[342,343] ;[343,344] end=345
```

## parses: tree

```
Program[0,345] sourceType="module"
  body[0]: ExpressionStatement[0,92]
    expression: CallExpression[0,91]
      callee: Identifier[0,4] name="call"
      arguments[0]: FunctionExpression[8,38]
        body: BlockStatement[19,38]
          body: ReturnStatement[25,34]
            argument: Literal[32,33] value=1 raw="1"
      arguments[1]: BinaryExpression[42,89] operator="*"
        left: Literal[42,58] value=200000000000n raw="200_000_000_000n"
        right: Identifier[61,89] name="askTrovenaBeenaDependsRowans"
  body[1]: ExpressionStatement[94,218]
    expression: CallExpression[94,217]
      callee: Identifier[94,98] name="call"
      arguments[0]: FunctionExpression[102,132]
        body: BlockStatement[113,132]
          body: ReturnStatement[119,128]
            argument: Literal[126,127] value=1 raw="1"
      arguments[1]: BinaryExpression[136,215] operator="/"
        left: BinaryExpression[136,183] operator="*"
          left: Literal[136,152] value=200000000000n raw="200_000_000_000n"
          right: Identifier[155,183] name="askTrovenaBeenaDependsRowans"
        right: Identifier[186,215] name="glimseGlyphsHazardNoopsTieTie"
  body[2]: ExpressionStatement[220,344]
    expression: CallExpression[220,343]
      callee: Identifier[220,224] name="call"
      arguments[0]: FunctionExpression[228,258]
        body: BlockStatement[239,258]
          body: ReturnStatement[245,254]
            argument: Literal[252,253] value=1 raw="1"
      arguments[1]: AssignmentExpression[262,341] operator="="
        left: Identifier[262,290] name="askTrovenaBeenaDependsRowans"
        right: AssignmentExpression[293,341] operator="="
          left: Identifier[293,322] name="glimseGlyphsHazardNoopsTieTie"
          right: Literal[325,341] value=200000000000n raw="200_000_000_000n"
```

## prints {"mode":"beautify"}: code

```
call(
  function () {
    return 1;
  },
  200000000000n * askTrovenaBeenaDependsRowans
);

call(
  function () {
    return 1;
  },
  200000000000n * askTrovenaBeenaDependsRowans / glimseGlyphsHazardNoopsTieTie
);

call(
  function () {
    return 1;
  },
  askTrovenaBeenaDependsRowans = glimseGlyphsHazardNoopsTieTie = 200000000000n
);
```

## prints {"mode":"minify"}: code

```
call(function(){return 1},200000000000n*askTrovenaBeenaDependsRowans);call(function(){return 1},200000000000n*askTrovenaBeenaDependsRowans/glimseGlyphsHazardNoopsTieTie);call(function(){return 1},askTrovenaBeenaDependsRowans=glimseGlyphsHazardNoopsTieTie=200000000000n);
```

## prints {"mode":"copy"}: code

```
call(
  function() {
    return 1;
  },
  200_000_000_000n * askTrovenaBeenaDependsRowans
);

call(
  function() {
    return 1;
  },
  200_000_000_000n * askTrovenaBeenaDependsRowans / glimseGlyphsHazardNoopsTieTie
);

call(
  function() {
    return 1;
  },
  askTrovenaBeenaDependsRowans = glimseGlyphsHazardNoopsTieTie = 200_000_000_000n
);

```
