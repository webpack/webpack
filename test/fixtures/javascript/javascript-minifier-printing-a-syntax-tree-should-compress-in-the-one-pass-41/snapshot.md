## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] const[15,20] name[21,22] =[23,24] num[25,26] ,[26,27] name[28,29] =[30,31] num[32,33] ;[33,34] return[35,41] [[42,43] name[43,44] <</>>/>>>[44,46] name[46,47] ,[47,48] name[49,50] <</>>/>>>[50,52] name[52,53] ,[53,54] name[55,56] <</>>/>>>[56,59] name[59,60] ,[60,61] name[62,63] &[63,64] name[64,65] ,[65,66] name[67,68] |[68,69] name[69,70] ,[70,71] name[72,73] ^[73,74] name[74,75] ,[75,76] name[77,78] ==/!=/===/!==[78,80] name[80,81] ,[81,82] name[83,84] ==/!=/===/!==[84,86] name[86,87] ,[87,88] name[89,90] ==/!=/===/!==[90,93] name[93,94] ,[94,95] name[96,97] </>/<=/>=[97,98] name[98,99] ,[99,100] name[101,102] </>/<=/>=[102,103] name[103,104] ,[104,105] name[106,107] </>/<=/>=[107,109] name[109,110] ,[110,111] name[112,113] </>/<=/>=[113,115] name[115,116] ,[116,117] name[118,119] in[120,122] name[123,124] ,[124,125] !/~[126,127] name[127,128] ,[128,129] +/-[130,131] name[131,132] ,[132,133] typeof[134,140] name[141,142] ,[142,143] void[144,148] name[149,150] ,[150,151] name[152,153] +/-[154,155] name[156,157] ,[157,158] name[159,160] /[161,162] name[163,164] ,[164,165] name[166,167] %[168,169] name[170,171] ,[171,172] name[173,174] **[175,177] name[178,179] ,[179,180] name[181,182] *[183,184] name[185,186] ][186,187] }[188,189] end=189
```

## parses: tree

```
Program[0,189] sourceType="module"
  body: FunctionDeclaration[0,189]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="o"
    body: BlockStatement[13,189]
      body[0]: VariableDeclaration[15,34] kind="const"
        declarations[0]: VariableDeclarator[21,26]
          id: Identifier[21,22] name="a"
          init: Literal[25,26] value=3 raw="3"
        declarations[1]: VariableDeclarator[28,33]
          id: Identifier[28,29] name="b"
          init: Literal[32,33] value=2 raw="2"
      body[1]: ReturnStatement[35,187]
        argument: ArrayExpression[42,187]
          elements[0]: BinaryExpression[43,47] operator="<<"
            left: Identifier[43,44] name="a"
            right: Identifier[46,47] name="b"
          elements[1]: BinaryExpression[49,53] operator=">>"
            left: Identifier[49,50] name="a"
            right: Identifier[52,53] name="b"
          elements[2]: BinaryExpression[55,60] operator=">>>"
            left: Identifier[55,56] name="a"
            right: Identifier[59,60] name="b"
          elements[3]: BinaryExpression[62,65] operator="&"
            left: Identifier[62,63] name="a"
            right: Identifier[64,65] name="b"
          elements[4]: BinaryExpression[67,70] operator="|"
            left: Identifier[67,68] name="a"
            right: Identifier[69,70] name="b"
          elements[5]: BinaryExpression[72,75] operator="^"
            left: Identifier[72,73] name="a"
            right: Identifier[74,75] name="b"
          elements[6]: BinaryExpression[77,81] operator="=="
            left: Identifier[77,78] name="a"
            right: Identifier[80,81] name="b"
          elements[7]: BinaryExpression[83,87] operator="!="
            left: Identifier[83,84] name="a"
            right: Identifier[86,87] name="b"
          elements[8]: BinaryExpression[89,94] operator="!=="
            left: Identifier[89,90] name="a"
            right: Identifier[93,94] name="b"
          elements[9]: BinaryExpression[96,99] operator="<"
            left: Identifier[96,97] name="a"
            right: Identifier[98,99] name="b"
          elements[10]: BinaryExpression[101,104] operator=">"
            left: Identifier[101,102] name="a"
            right: Identifier[103,104] name="b"
          elements[11]: BinaryExpression[106,110] operator="<="
            left: Identifier[106,107] name="a"
            right: Identifier[109,110] name="b"
          elements[12]: BinaryExpression[112,116] operator=">="
            left: Identifier[112,113] name="a"
            right: Identifier[115,116] name="b"
          elements[13]: BinaryExpression[118,124] operator="in"
            left: Identifier[118,119] name="a"
            right: Identifier[123,124] name="o"
          elements[14]: UnaryExpression[126,128] prefix operator="~"
            argument: Identifier[127,128] name="a"
          elements[15]: UnaryExpression[130,132] prefix operator="+"
            argument: Identifier[131,132] name="a"
          elements[16]: UnaryExpression[134,142] prefix operator="typeof"
            argument: Identifier[141,142] name="a"
          elements[17]: UnaryExpression[144,150] prefix operator="void"
            argument: Identifier[149,150] name="a"
          elements[18]: BinaryExpression[152,157] operator="-"
            left: Identifier[152,153] name="a"
            right: Identifier[156,157] name="b"
          elements[19]: BinaryExpression[159,164] operator="/"
            left: Identifier[159,160] name="a"
            right: Identifier[163,164] name="b"
          elements[20]: BinaryExpression[166,171] operator="%"
            left: Identifier[166,167] name="a"
            right: Identifier[170,171] name="b"
          elements[21]: BinaryExpression[173,179] operator="**"
            left: Identifier[173,174] name="a"
            right: Identifier[178,179] name="b"
          elements[22]: BinaryExpression[181,186] operator="*"
            left: Identifier[181,182] name="a"
            right: Identifier[185,186] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(o) {
  const a = 3, b = 2;
  return [
    a << b,
    a >> b,
    a >>> b,
    a & b,
    a | b,
    a ^ b,
    a == b,
    a != b,
    a !== b,
    a < b,
    a > b,
    a <= b,
    a >= b,
    a in o,
    ~a,
    +a,
    typeof a,
    void a,
    a - b,
    a / b,
    a % b,
    a ** b,
    a * b
  ];
}
```

## prints {"mode":"minify"}: code

```
function f(o){const a=3,b=2;return[a<<b,a>>b,a>>>b,a&b,a|b,a^b,a==b,a!=b,a!==b,a<b,a>b,a<=b,a>=b,a in o,~a,+a,typeof a,void a,a-b,a/b,a%b,a**b,a*b]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){return[12,0,0,2,3,1,!1,!0,!0,!1,!0,!1,!0,3 in a,-4,3,"number",void 3,1,3/2,1,9,6]}
```

## prints {"mode":"copy"}: code

```
function f(o){ const a = 3, b = 2; return [a<<b, a>>b, a>>>b, a&b, a|b, a^b, a==b, a!=b, a!==b, a<b, a>b, a<=b, a>=b, a in o, ~a, +a, typeof a, void a, a - b, a / b, a % b, a ** b, a * b] }
```
