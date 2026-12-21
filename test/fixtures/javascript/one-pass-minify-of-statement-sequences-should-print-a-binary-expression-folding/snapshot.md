## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] num[6,7] ;[7,8] name[8,15] .[15,16] name[16,19] ([19,20] num[20,29] /[29,30] num[30,31] ,[31,32] num[32,33] /[33,34] num[34,35] ,[35,36] num[36,37] /[37,38] num[38,39] *[39,40] num[40,41] ,[41,42] +/-[42,43] num[43,48]=1e+300 *[48,49] num[49,53]=10000000000 ,[53,54] num[54,55] *[55,56] string[56,59|57,58]="a" ,[59,60] string[60,63|61,62]="a" *[63,64] num[64,65] +/-[65,66] num[66,67] ,[67,68] name[68,69] /[69,70] ([70,71] num[71,72] /[72,73] num[73,74] )[74,75] ,[75,76] name[76,77] +/-[77,78] ([78,79] +/-[79,80] num[80,81] /[81,82] num[82,83] )[83,84] ,[84,85] +/-[85,86] ([86,87] num[87,88] /[88,89] num[89,90] )[90,91] ,[91,92] ([92,93] num[93,94] /[94,95] num[95,96] )[96,97] .[97,98] name[98,112] ([112,113] )[113,114] ,[114,115] num[115,116] **[116,118] num[118,121]=2000 ,[121,122] name[122,123] **[123,125] ([125,126] num[126,127] /[127,128] num[128,129] )[129,130] ,[130,131] name[131,132] ([132,133] )[133,134] /[134,135] num[135,136] ,[136,137] name[137,138] /[138,139] ([139,140] num[140,141] /[141,142] num[142,143] *[143,144] num[144,145] )[145,146] ,[146,147] name[147,148] +/-[148,149] ([149,150] +/-[150,151] num[151,152] /[152,153] num[153,154] *[154,155] num[155,156] )[156,157] ,[157,158] +/-[158,159] ([159,160] num[160,161] /[161,162] num[162,163] *[163,164] num[164,165] )[165,166] ,[166,167] ([167,168] num[168,169] /[169,170] num[170,171] *[171,172] num[172,173] )[173,174] .[174,175] name[175,189] ([189,190] )[190,191] ,[191,192] name[192,193] **[193,195] ([195,196] num[196,197] /[197,198] num[198,199] *[199,200] num[200,201] )[201,202] )[202,203] end=203
```

## parses: tree

```
Program[0,203] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,5] name="a"
      init: Literal[6,7] value=2 raw="2"
  body[1]: ExpressionStatement[8,203]
    expression: CallExpression[8,203]
      callee: MemberExpression[8,19]
        object: Identifier[8,15] name="console"
        property: Identifier[16,19] name="log"
      arguments[0]: BinaryExpression[20,31] operator="/"
        left: Literal[20,29] value=123456789 raw="123456789"
        right: Literal[30,31] value=0 raw="0"
      arguments[1]: BinaryExpression[32,35] operator="/"
        left: Literal[32,33] value=2 raw="2"
        right: Literal[34,35] value=0 raw="0"
      arguments[2]: BinaryExpression[36,41] operator="*"
        left: BinaryExpression[36,39] operator="/"
          left: Literal[36,37] value=3 raw="3"
          right: Literal[38,39] value=0 raw="0"
        right: Literal[40,41] value=2 raw="2"
      arguments[3]: BinaryExpression[42,53] operator="*"
        left: UnaryExpression[42,48] prefix operator="-"
          argument: Literal[43,48] value=1e+300 raw="1e300"
        right: Literal[49,53] value=10000000000 raw="1e10"
      arguments[4]: BinaryExpression[54,59] operator="*"
        left: Literal[54,55] value=1 raw="1"
        right: Literal[56,59] value="a" raw="\"a\""
      arguments[5]: BinaryExpression[60,67] operator="+"
        left: BinaryExpression[60,65] operator="*"
          left: Literal[60,63] value="a" raw="\"a\""
          right: Literal[64,65] value=2 raw="2"
        right: Literal[66,67] value=1 raw="1"
      arguments[6]: BinaryExpression[68,75] operator="/"
        left: Identifier[68,69] name="a"
        right: BinaryExpression[71,74] operator="/"
          left: Literal[71,72] value=2 raw="2"
          right: Literal[73,74] value=0 raw="0"
      arguments[7]: BinaryExpression[76,84] operator="-"
        left: Identifier[76,77] name="a"
        right: BinaryExpression[79,83] operator="/"
          left: UnaryExpression[79,81] prefix operator="-"
            argument: Literal[80,81] value=2 raw="2"
          right: Literal[82,83] value=0 raw="0"
      arguments[8]: UnaryExpression[85,91] prefix operator="-"
        argument: BinaryExpression[87,90] operator="/"
          left: Literal[87,88] value=2 raw="2"
          right: Literal[89,90] value=0 raw="0"
      arguments[9]: CallExpression[92,114]
        callee: MemberExpression[92,112]
          object: BinaryExpression[93,96] operator="/"
            left: Literal[93,94] value=2 raw="2"
            right: Literal[95,96] value=0 raw="0"
          property: Identifier[98,112] name="toLocaleString"
      arguments[10]: BinaryExpression[115,121] operator="**"
        left: Literal[115,116] value=2 raw="2"
        right: Literal[118,121] value=2000 raw="2e3"
      arguments[11]: BinaryExpression[122,130] operator="**"
        left: Identifier[122,123] name="a"
        right: BinaryExpression[126,129] operator="/"
          left: Literal[126,127] value=2 raw="2"
          right: Literal[128,129] value=0 raw="0"
      arguments[12]: BinaryExpression[131,136] operator="/"
        left: CallExpression[131,134]
          callee: Identifier[131,132] name="f"
        right: Literal[135,136] value=0 raw="0"
      arguments[13]: BinaryExpression[137,146] operator="/"
        left: Identifier[137,138] name="a"
        right: BinaryExpression[140,145] operator="*"
          left: BinaryExpression[140,143] operator="/"
            left: Literal[140,141] value=3 raw="3"
            right: Literal[142,143] value=0 raw="0"
          right: Literal[144,145] value=2 raw="2"
      arguments[14]: BinaryExpression[147,157] operator="-"
        left: Identifier[147,148] name="a"
        right: BinaryExpression[150,156] operator="*"
          left: BinaryExpression[150,154] operator="/"
            left: UnaryExpression[150,152] prefix operator="-"
              argument: Literal[151,152] value=3 raw="3"
            right: Literal[153,154] value=0 raw="0"
          right: Literal[155,156] value=2 raw="2"
      arguments[15]: UnaryExpression[158,166] prefix operator="-"
        argument: BinaryExpression[160,165] operator="*"
          left: BinaryExpression[160,163] operator="/"
            left: Literal[160,161] value=3 raw="3"
            right: Literal[162,163] value=0 raw="0"
          right: Literal[164,165] value=2 raw="2"
      arguments[16]: CallExpression[167,191]
        callee: MemberExpression[167,189]
          object: BinaryExpression[168,173] operator="*"
            left: BinaryExpression[168,171] operator="/"
              left: Literal[168,169] value=3 raw="3"
              right: Literal[170,171] value=0 raw="0"
            right: Literal[172,173] value=2 raw="2"
          property: Identifier[175,189] name="toLocaleString"
      arguments[17]: BinaryExpression[192,202] operator="**"
        left: Identifier[192,193] name="a"
        right: BinaryExpression[196,201] operator="*"
          left: BinaryExpression[196,199] operator="/"
            left: Literal[196,197] value=3 raw="3"
            right: Literal[198,199] value=0 raw="0"
          right: Literal[200,201] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var a = 2;
console.log(
  123456789 / 0,
  2 / 0,
  3 / 0 * 2,
  -1e300 * 1e10,
  1 * "a",
  "a" * 2 + 1,
  a / (2 / 0),
  a - -2 / 0,
  -(2 / 0),
  (2 / 0).toLocaleString(),
  2 ** 2e3,
  a ** (2 / 0),
  f() / 0,
  a / (3 / 0 * 2),
  a - -3 / 0 * 2,
  -(3 / 0 * 2),
  (3 / 0 * 2).toLocaleString(),
  a ** (3 / 0 * 2)
);
```

## prints {"mode":"minify"}: code

```
var a=2;console.log(0x75bcd15/0,2/0,3/0*2,-1e300*1e10,1*"a","a"*2+1,a/(2/0),a- -2/0,-(2/0),(2/0).toLocaleString(),2**2e3,a**(2/0),f()/0,a/(3/0*2),a- -3/0*2,-(3/0*2),(3/0*2).toLocaleString(),a**(3/0*2));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a=2;console.log(1/0,2/0,1/0,-1/0,NaN,NaN,a/(2/0),a- -2/0,-2/0,(2/0).toLocaleString(),1/0,a**(2/0),f()/0,a/(1/0),a- -1/0,-1/0,(1/0).toLocaleString(),a**(1/0));
```

## prints {"mode":"copy"}: code

```
var a=2;console.log(123456789/0,2/0,3/0*2,-1e300*1e10,1*"a","a"*2+1,a/(2/0),a-(-2/0),-(2/0),(2/0).toLocaleString(),2**2e3,a**(2/0),f()/0,a/(3/0*2),a-(-3/0*2),-(3/0*2),(3/0*2).toLocaleString(),a**(3/0*2))
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true}: code

```
console.log(1/0,2/0,1/0,-1/0,NaN,NaN,0,1/0,-2/0,(2/0).toLocaleString(),1/0,1/0,f()/0,0,1/0,-1/0,(1/0).toLocaleString(),1/0);
```
