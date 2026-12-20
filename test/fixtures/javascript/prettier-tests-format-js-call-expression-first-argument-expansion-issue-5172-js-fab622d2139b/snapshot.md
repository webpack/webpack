## tokenizes: tokens

```
name[0,4] ([4,5] function[10,18] ([18,19] )[19,20] {[21,22] return[31,37] num[38,39] ;[39,40] }[45,46] ,[46,47] name[52,56] ??[57,59] name[60,64] ??[65,67] name[68,72] ??[73,75] name[76,80] ??[81,83] name[84,88] ??[89,91] name[92,96] ??[97,99] name[100,104] ??[105,107] name[108,112] ??[113,115] name[116,120] ??[121,123] string[124,130|125,129]="test" )[131,132] ;[132,133] name[135,139] ([139,140] function[140,148] ([149,150] )[150,151] {[152,153] return[156,162] num[163,164] ;[164,165] }[166,167] ,[167,168] name[169,173] ||[174,176] ([177,178] name[178,182] ??[183,185] name[186,190] ??[191,193] name[194,198] ??[199,201] name[202,206] ??[207,209] name[210,214] ??[215,217] name[218,222] ??[223,225] name[226,230] ??[231,233] name[234,238] ??[239,241] string[242,248|243,247]="test" )[248,249] )[249,250] ;[250,251] end=252
```

## parses: tree

```
Program[0,252] sourceType="module"
  body[0]: ExpressionStatement[0,133]
    expression: CallExpression[0,132]
      callee: Identifier[0,4] name="call"
      arguments[0]: FunctionExpression[10,46]
        body: BlockStatement[21,46]
          body: ReturnStatement[31,40]
            argument: Literal[38,39] value=1 raw="1"
      arguments[1]: LogicalExpression[52,130] operator="??"
        left: LogicalExpression[52,120] operator="??"
          left: LogicalExpression[52,112] operator="??"
            left: LogicalExpression[52,104] operator="??"
              left: LogicalExpression[52,96] operator="??"
                left: LogicalExpression[52,88] operator="??"
                  left: LogicalExpression[52,80] operator="??"
                    left: LogicalExpression[52,72] operator="??"
                      left: LogicalExpression[52,64] operator="??"
                        left: Identifier[52,56] name="$var"
                        right: Identifier[60,64] name="$var"
                      right: Identifier[68,72] name="$var"
                    right: Identifier[76,80] name="$var"
                  right: Identifier[84,88] name="$var"
                right: Identifier[92,96] name="$var"
              right: Identifier[100,104] name="$var"
            right: Identifier[108,112] name="$var"
          right: Identifier[116,120] name="$var"
        right: Literal[124,130] value="test" raw="'test'"
  body[1]: ExpressionStatement[135,251]
    expression: CallExpression[135,250]
      callee: Identifier[135,139] name="call"
      arguments[0]: FunctionExpression[140,167]
        body: BlockStatement[152,167]
          body: ReturnStatement[156,165]
            argument: Literal[163,164] value=1 raw="1"
      arguments[1]: LogicalExpression[169,249] operator="||"
        left: Identifier[169,173] name="$var"
        right: LogicalExpression[178,248] operator="??"
          left: LogicalExpression[178,238] operator="??"
            left: LogicalExpression[178,230] operator="??"
              left: LogicalExpression[178,222] operator="??"
                left: LogicalExpression[178,214] operator="??"
                  left: LogicalExpression[178,206] operator="??"
                    left: LogicalExpression[178,198] operator="??"
                      left: LogicalExpression[178,190] operator="??"
                        left: Identifier[178,182] name="$var"
                        right: Identifier[186,190] name="$var"
                      right: Identifier[194,198] name="$var"
                    right: Identifier[202,206] name="$var"
                  right: Identifier[210,214] name="$var"
                right: Identifier[218,222] name="$var"
              right: Identifier[226,230] name="$var"
            right: Identifier[234,238] name="$var"
          right: Literal[242,248] value="test" raw="\"test\""
```

## prints {"mode":"beautify"}: code

```
call(
  function () {
    return 1;
  },
  $var ?? $var ?? $var ?? $var ?? $var ?? $var ?? $var ?? $var ?? $var ?? "test"
);

call(
  function () {
    return 1;
  },
  $var ||
    ($var ?? $var ?? $var ?? $var ?? $var ?? $var ?? $var ?? $var ?? "test")
);
```

## prints {"mode":"minify"}: code

```
call(function(){return 1},$var??$var??$var??$var??$var??$var??$var??$var??$var??"test");call(function(){return 1},$var||($var??$var??$var??$var??$var??$var??$var??$var??"test"));
```

## prints {"mode":"copy"}: code

```
call(
    function() {
        return 1;
    },
    $var ?? $var ?? $var ?? $var ?? $var ?? $var ?? $var ?? $var ?? $var ?? 'test'
);

call(function () {
  return 1;
}, $var || ($var ?? $var ?? $var ?? $var ?? $var ?? $var ?? $var ?? $var ?? "test"));

```
