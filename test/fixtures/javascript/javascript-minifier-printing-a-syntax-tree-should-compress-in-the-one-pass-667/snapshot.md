## tokenizes: tokens

```
delete[0,6] name[7,13] .[13,14] name[14,23] .[23,24] name[24,31] ;[31,32] name[32,36] .[36,37] name[37,42] ++/--[42,44] ;[44,45] [[45,46] name[46,52] .[52,53] name[53,62] .[62,63] name[63,67] ][67,68] =[68,69] [[69,70] name[70,71] ][71,72] ;[72,73] for[73,76] ([76,77] name[77,81] .[81,82] name[82,86] in[87,89] name[90,91] )[91,92] ;[92,93] name[93,94] =[94,95] [[95,96] ([96,97] num[97,98] )[98,99] .[99,100] name[100,107] ([107,108] num[108,109] )[109,110] ,[110,111] name[111,115] .[115,116] name[116,121] ([121,122] num[122,125] )[125,126] ,[126,127] string[127,131|128,130]=" a" .[131,132] name[132,136] ([136,137] )[137,138] ,[138,139] name[139,143] .[143,144] name[144,148] ([148,149] num[149,152] )[152,153] ,[153,154] name[154,158] .[158,159] name[159,164] ([164,165] num[165,168] )[168,169] ][169,170] end=170
```

## parses: tree

```
Program[0,170] sourceType="module"
  body[0]: ExpressionStatement[0,32]
    expression: UnaryExpression[0,31] prefix operator="delete"
      argument: MemberExpression[7,31]
        object: MemberExpression[7,23]
          object: Identifier[7,13] name="Number"
          property: Identifier[14,23] name="prototype"
        property: Identifier[24,31] name="toFixed"
  body[1]: ExpressionStatement[32,45]
    expression: UpdateExpression[32,44] operator="++"
      argument: MemberExpression[32,42]
        object: Identifier[32,36] name="Math"
        property: Identifier[37,42] name="round"
  body[2]: ExpressionStatement[45,73]
    expression: AssignmentExpression[45,72] operator="="
      left: ArrayPattern[45,68]
        elements: MemberExpression[46,67]
          object: MemberExpression[46,62]
            object: Identifier[46,52] name="String"
            property: Identifier[53,62] name="prototype"
          property: Identifier[63,67] name="trim"
      right: ArrayExpression[69,72]
        elements: Identifier[70,71] name="f"
  body[3]: ForInStatement[73,93]
    left: MemberExpression[77,86]
      object: Identifier[77,81] name="Math"
      property: Identifier[82,86] name="ceil"
    right: Identifier[90,91] name="o"
    body: EmptyStatement[92,93]
  body[4]: ExpressionStatement[93,170]
    expression: AssignmentExpression[93,170] operator="="
      left: Identifier[93,94] name="x"
      right: ArrayExpression[95,170]
        elements[0]: CallExpression[96,110]
          callee: MemberExpression[96,107]
            object: Literal[97,98] value=1 raw="1"
            property: Identifier[100,107] name="toFixed"
          arguments: Literal[108,109] value=1 raw="1"
        elements[1]: CallExpression[111,126]
          callee: MemberExpression[111,121]
            object: Identifier[111,115] name="Math"
            property: Identifier[116,121] name="round"
          arguments: Literal[122,125] value=1.5 raw="1.5"
        elements[2]: CallExpression[127,138]
          callee: MemberExpression[127,136]
            object: Literal[127,131] value=" a" raw="\" a\""
            property: Identifier[132,136] name="trim"
        elements[3]: CallExpression[139,153]
          callee: MemberExpression[139,148]
            object: Identifier[139,143] name="Math"
            property: Identifier[144,148] name="ceil"
          arguments: Literal[149,152] value=1.5 raw="1.5"
        elements[4]: CallExpression[154,169]
          callee: MemberExpression[154,164]
            object: Identifier[154,158] name="Math"
            property: Identifier[159,164] name="floor"
          arguments: Literal[165,168] value=1.5 raw="1.5"
```

## prints {"mode":"beautify"}: code

```
delete Number.prototype.toFixed;
Math.round++;
[String.prototype.trim] = [f];
for (Math.ceil in o) ;
x =
  [
    1..toFixed(1),
    Math.round(1.5),
    " a".trim(),
    Math.ceil(1.5),
    Math.floor(1.5)
  ];
```

## prints {"mode":"minify"}: code

```
delete Number.prototype.toFixed;Math.round++;[String.prototype.trim]=[f];for(Math.ceil in o);x=[1..toFixed(1),Math.round(1.5)," a".trim(),Math.ceil(1.5),Math.floor(1.5)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
delete Number.prototype.toFixed,Math.round++,[String.prototype.trim]=[f];for(Math.ceil in o);x=[1..toFixed(1),Math.round(1.5)," a".trim(),Math.ceil(1.5),1];
```

## prints {"mode":"copy"}: code

```
delete Number.prototype.toFixed;Math.round++;[String.prototype.trim]=[f];for(Math.ceil in o);x=[(1).toFixed(1),Math.round(1.5)," a".trim(),Math.ceil(1.5),Math.floor(1.5)]
```
