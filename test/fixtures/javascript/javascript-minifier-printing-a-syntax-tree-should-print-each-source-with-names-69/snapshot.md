## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] ([8,9] name[9,10] in[11,13] name[14,15] )[15,16] ;[16,17] for[18,21] ([22,23] var[23,26] name[27,28] =[29,30] ([31,32] name[32,33] in[34,36] name[37,38] )[38,39] ;[39,40] ;[41,42] )[42,43] ;[43,44] for[45,48] ([49,50] ([50,51] name[51,52] in[53,55] name[56,57] )[57,58] ;[58,59] ;[60,61] )[61,62] ;[62,63] for[64,67] ([68,69] name[69,70] =[71,72] ([73,74] name[74,75] in[76,78] name[79,80] )[80,81] ?[82,83] num[84,85] :[86,87] num[88,89] ;[89,90] ;[91,92] )[92,93] ;[93,94] for[95,98] ([99,100] var[100,103] name[104,105] =[106,107] ([108,109] )[109,110] =>[111,113] ([114,115] name[115,116] in[117,119] name[120,121] )[121,122] ;[122,123] ;[124,125] )[125,126] ;[126,127] for[128,131] ([132,133] var[133,136] name[137,138] =[139,140] function[141,149] ([150,151] )[151,152] {[153,154] return[155,161] name[162,163] in[164,166] name[167,168] }[169,170] ;[170,171] ;[172,173] )[173,174] ;[174,175] for[176,179] ([180,181] var[181,184] name[185,186] =[187,188] [[189,190] name[190,191] in[192,194] name[195,196] ][196,197] ;[197,198] ;[199,200] )[200,201] ;[201,202] end=202
```

## parses: tree

```
Program[0,202] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,5] name="a"
      init: BinaryExpression[9,15] operator="in"
        left: Identifier[9,10] name="b"
        right: Identifier[14,15] name="c"
  body[1]: ForStatement[18,44]
    init: VariableDeclaration[23,39] kind="var"
      declarations: VariableDeclarator[27,39]
        id: Identifier[27,28] name="a"
        init: BinaryExpression[32,38] operator="in"
          left: Identifier[32,33] name="b"
          right: Identifier[37,38] name="c"
    body: EmptyStatement[43,44]
  body[2]: ForStatement[45,63]
    init: BinaryExpression[51,57] operator="in"
      left: Identifier[51,52] name="a"
      right: Identifier[56,57] name="b"
    body: EmptyStatement[62,63]
  body[3]: ForStatement[64,94]
    init: AssignmentExpression[69,89] operator="="
      left: Identifier[69,70] name="a"
      right: ConditionalExpression[73,89]
        test: BinaryExpression[74,80] operator="in"
          left: Identifier[74,75] name="b"
          right: Identifier[79,80] name="c"
        consequent: Literal[84,85] value=1 raw="1"
        alternate: Literal[88,89] value=2 raw="2"
    body: EmptyStatement[93,94]
  body[4]: ForStatement[95,127]
    init: VariableDeclaration[100,122] kind="var"
      declarations: VariableDeclarator[104,122]
        id: Identifier[104,105] name="a"
        init: ArrowFunctionExpression[108,122] expression
          body: BinaryExpression[115,121] operator="in"
            left: Identifier[115,116] name="b"
            right: Identifier[120,121] name="c"
    body: EmptyStatement[126,127]
  body[5]: ForStatement[128,175]
    init: VariableDeclaration[133,170] kind="var"
      declarations: VariableDeclarator[137,170]
        id: Identifier[137,138] name="a"
        init: FunctionExpression[141,170]
          body: BlockStatement[153,170]
            body: ReturnStatement[155,168]
              argument: BinaryExpression[162,168] operator="in"
                left: Identifier[162,163] name="b"
                right: Identifier[167,168] name="c"
    body: EmptyStatement[174,175]
  body[6]: ForStatement[176,202]
    init: VariableDeclaration[181,197] kind="var"
      declarations: VariableDeclarator[185,197]
        id: Identifier[185,186] name="x"
        init: ArrayExpression[189,197]
          elements: BinaryExpression[190,196] operator="in"
            left: Identifier[190,191] name="b"
            right: Identifier[195,196] name="c"
    body: EmptyStatement[201,202]
```

## prints {"mode":"beautify"}: code

```
var a = b in c;
for (var a = (b in c); ;) ;
for ((a in b); ;) ;
for ((a = b in c ? 1 : 2); ;) ;
for (var a = (() => b in c); ;) ;
for (
  var a =
    function() {
      return b in c;
    }; ;
) ;
for (var x = ([b in c]); ;) ;
```

## prints {"mode":"minify"}: code

```
var a=b in c;for(var a=(b in c);;);for((a in b);;);for((a=b in c?1:2);;);for(var a=(()=>b in c);;);for(var a=function(){return b in c};;);for(var x=([b in c]);;);
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
for(var a=(b in c),a=(b in c);;);for((a in b);;);for((a=b in c?1:2);;);for(var a=(()=>b in c);;);for(var a=function(){return b in c};;);for(var x=([b in c]);;);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
for(var a=(b in c),a=(b in c);;);for((a in b);;);for((a=b in c?1:2);;);for(var a=(()=>b in c);;);for(var a=function(){return b in c};;);for(var x=([b in c]);;);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
for(var a=(b in c),a=(b in c);;);for((a in b);;);for((a=b in c?1:2);;);for(var a=(()=>b in c);;);for(var a=function(){return b in c};;);for(var x=([b in c]);;);
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
for(var a=(b in c),a=(b in c);;);for((a in b);;);for((a=b in c?1:2);;);for(var a=(()=>b in c);;);for(var a=function(){return b in c};;);for(var x=([b in c]);;);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
for(var a=(b in c),a=(b in c);;);for((a in b);;);for((a=b in c?1:2);;);for(var a=(()=>b in c);;);for(var a=function(){return b in c};;);for(var x=([b in c]);;);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
for(var a=(b in c),a=(b in c);;);for((a in b);;);for((a=b in c?1:2);;);for(var a=(()=>b in c);;);for(var a=function(){return b in c};;);for(var x=([b in c]);;);
```

## prints {"mode":"copy"}: code

```
var a = (b in c); for (var a = (b in c); ;); for ((a in b); ;); for (a = (b in c) ? 1 : 2; ;); for (var a = () => (b in c); ;); for (var a = function () { return b in c }; ;); for (var x = [b in c]; ;);
```
