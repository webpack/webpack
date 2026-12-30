## blanks: code

```
f    <= x;
f    << x;
f    / x;
f   
/ x / 2;
f    * x;
f    % x;
f    ** x;
f    & x;
f    == x;
f    !== x;
f    && x;
f    ?? x;
f    in x;
f    instanceof x;
f    ? x : y;
a < b > +c;
a < b > -c;
a       / d;

```

## writes TypeScript's nodes: tree

```
Program[0,213] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: BinaryExpression[0,9] operator="<="
      left: TSInstantiationExpression[0,4]
        expression: Identifier[0,1] name="f"
        typeArguments: TSTypeParameterInstantiation[1,4]
          params: TSTypeReference[2,3]
            typeName: Identifier[2,3] name="T"
      right: Identifier[8,9] name="x"
  body[1]: ExpressionStatement[11,21]
    expression: BinaryExpression[11,20] operator="<<"
      left: TSInstantiationExpression[11,15]
        expression: Identifier[11,12] name="f"
        typeArguments: TSTypeParameterInstantiation[12,15]
          params: TSTypeReference[13,14]
            typeName: Identifier[13,14] name="T"
      right: Identifier[19,20] name="x"
  body[2]: ExpressionStatement[22,31]
    expression: BinaryExpression[22,30] operator="/"
      left: TSInstantiationExpression[22,26]
        expression: Identifier[22,23] name="f"
        typeArguments: TSTypeParameterInstantiation[23,26]
          params: TSTypeReference[24,25]
            typeName: Identifier[24,25] name="T"
      right: Identifier[29,30] name="x"
  body[3]: ExpressionStatement[32,45]
    expression: BinaryExpression[32,44] operator="/"
      left: BinaryExpression[32,40] operator="/"
        left: TSInstantiationExpression[32,36]
          expression: Identifier[32,33] name="f"
          typeArguments: TSTypeParameterInstantiation[33,36]
            params: TSTypeReference[34,35]
              typeName: Identifier[34,35] name="T"
        right: Identifier[39,40] name="x"
      right: Literal[43,44] value=2 raw="2"
  body[4]: ExpressionStatement[46,55]
    expression: BinaryExpression[46,54] operator="*"
      left: TSInstantiationExpression[46,50]
        expression: Identifier[46,47] name="f"
        typeArguments: TSTypeParameterInstantiation[47,50]
          params: TSTypeReference[48,49]
            typeName: Identifier[48,49] name="T"
      right: Identifier[53,54] name="x"
  body[5]: ExpressionStatement[56,65]
    expression: BinaryExpression[56,64] operator="%"
      left: TSInstantiationExpression[56,60]
        expression: Identifier[56,57] name="f"
        typeArguments: TSTypeParameterInstantiation[57,60]
          params: TSTypeReference[58,59]
            typeName: Identifier[58,59] name="T"
      right: Identifier[63,64] name="x"
  body[6]: ExpressionStatement[66,76]
    expression: BinaryExpression[66,75] operator="**"
      left: TSInstantiationExpression[66,70]
        expression: Identifier[66,67] name="f"
        typeArguments: TSTypeParameterInstantiation[67,70]
          params: TSTypeReference[68,69]
            typeName: Identifier[68,69] name="T"
      right: Identifier[74,75] name="x"
  body[7]: ExpressionStatement[77,86]
    expression: BinaryExpression[77,85] operator="&"
      left: TSInstantiationExpression[77,81]
        expression: Identifier[77,78] name="f"
        typeArguments: TSTypeParameterInstantiation[78,81]
          params: TSTypeReference[79,80]
            typeName: Identifier[79,80] name="T"
      right: Identifier[84,85] name="x"
  body[8]: ExpressionStatement[87,97]
    expression: BinaryExpression[87,96] operator="=="
      left: TSInstantiationExpression[87,91]
        expression: Identifier[87,88] name="f"
        typeArguments: TSTypeParameterInstantiation[88,91]
          params: TSTypeReference[89,90]
            typeName: Identifier[89,90] name="T"
      right: Identifier[95,96] name="x"
  body[9]: ExpressionStatement[98,109]
    expression: BinaryExpression[98,108] operator="!=="
      left: TSInstantiationExpression[98,102]
        expression: Identifier[98,99] name="f"
        typeArguments: TSTypeParameterInstantiation[99,102]
          params: TSTypeReference[100,101]
            typeName: Identifier[100,101] name="T"
      right: Identifier[107,108] name="x"
  body[10]: ExpressionStatement[110,120]
    expression: LogicalExpression[110,119] operator="&&"
      left: TSInstantiationExpression[110,114]
        expression: Identifier[110,111] name="f"
        typeArguments: TSTypeParameterInstantiation[111,114]
          params: TSTypeReference[112,113]
            typeName: Identifier[112,113] name="T"
      right: Identifier[118,119] name="x"
  body[11]: ExpressionStatement[121,131]
    expression: LogicalExpression[121,130] operator="??"
      left: TSInstantiationExpression[121,125]
        expression: Identifier[121,122] name="f"
        typeArguments: TSTypeParameterInstantiation[122,125]
          params: TSTypeReference[123,124]
            typeName: Identifier[123,124] name="T"
      right: Identifier[129,130] name="x"
  body[12]: ExpressionStatement[132,142]
    expression: BinaryExpression[132,141] operator="in"
      left: TSInstantiationExpression[132,136]
        expression: Identifier[132,133] name="f"
        typeArguments: TSTypeParameterInstantiation[133,136]
          params: TSTypeReference[134,135]
            typeName: Identifier[134,135] name="T"
      right: Identifier[140,141] name="x"
  body[13]: ExpressionStatement[143,161]
    expression: BinaryExpression[143,160] operator="instanceof"
      left: TSInstantiationExpression[143,147]
        expression: Identifier[143,144] name="f"
        typeArguments: TSTypeParameterInstantiation[144,147]
          params: TSTypeReference[145,146]
            typeName: Identifier[145,146] name="T"
      right: Identifier[159,160] name="x"
  body[14]: ExpressionStatement[162,175]
    expression: ConditionalExpression[162,174]
      test: TSInstantiationExpression[162,166]
        expression: Identifier[162,163] name="f"
        typeArguments: TSTypeParameterInstantiation[163,166]
          params: TSTypeReference[164,165]
            typeName: Identifier[164,165] name="T"
      consequent: Identifier[169,170] name="x"
      alternate: Identifier[173,174] name="y"
  body[15]: ExpressionStatement[176,187]
    expression: BinaryExpression[176,186] operator=">"
      left: BinaryExpression[176,181] operator="<"
        left: Identifier[176,177] name="a"
        right: Identifier[180,181] name="b"
      right: UnaryExpression[184,186] prefix operator="+"
        argument: Identifier[185,186] name="c"
  body[16]: ExpressionStatement[188,199]
    expression: BinaryExpression[188,198] operator=">"
      left: BinaryExpression[188,193] operator="<"
        left: Identifier[188,189] name="a"
        right: Identifier[192,193] name="b"
      right: UnaryExpression[196,198] prefix operator="-"
        argument: Identifier[197,198] name="c"
  body[17]: ExpressionStatement[200,212]
    expression: BinaryExpression[200,211] operator="/"
      left: TSInstantiationExpression[200,207]
        expression: Identifier[200,201] name="a"
        typeArguments: TSTypeParameterInstantiation[201,207]
          params[0]: TSTypeReference[202,203]
            typeName: Identifier[202,203] name="b"
          params[1]: TSTypeReference[205,206]
            typeName: Identifier[205,206] name="c"
      right: Identifier[210,211] name="d"
```

## tokenizes: tokens

```
name[0,1] </>/<=/>=[5,7] name[8,9] ;[9,10] name[11,12] <</>>/>>>[16,18] name[19,20] ;[20,21] name[22,23] /[27,28] name[29,30] ;[30,31] name[32,33] /[37,38] name[39,40] /[41,42] num[43,44] ;[44,45] name[46,47] *[51,52] name[53,54] ;[54,55] name[56,57] %[61,62] name[63,64] ;[64,65] name[66,67] **[71,73] name[74,75] ;[75,76] name[77,78] &[82,83] name[84,85] ;[85,86] name[87,88] ==/!=/===/!==[92,94] name[95,96] ;[96,97] name[98,99] ==/!=/===/!==[103,106] name[107,108] ;[108,109] name[110,111] &&[115,117] name[118,119] ;[119,120] name[121,122] ??[126,128] name[129,130] ;[130,131] name[132,133] in[137,139] name[140,141] ;[141,142] name[143,144] instanceof[148,158] name[159,160] ;[160,161] name[162,163] ?[167,168] name[169,170] :[171,172] name[173,174] ;[174,175] name[176,177] </>/<=/>=[178,179] name[180,181] </>/<=/>=[182,183] +/-[184,185] name[185,186] ;[186,187] name[188,189] </>/<=/>=[190,191] name[192,193] </>/<=/>=[194,195] +/-[196,197] name[197,198] ;[198,199] name[200,201] /[208,209] name[210,211] ;[211,212] end=213
```

## parses: tree

```
Program[0,213] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: BinaryExpression[0,9] operator="<="
      left: Identifier[0,1] name="f"
      right: Identifier[8,9] name="x"
  body[1]: ExpressionStatement[11,21]
    expression: BinaryExpression[11,20] operator="<<"
      left: Identifier[11,12] name="f"
      right: Identifier[19,20] name="x"
  body[2]: ExpressionStatement[22,31]
    expression: BinaryExpression[22,30] operator="/"
      left: Identifier[22,23] name="f"
      right: Identifier[29,30] name="x"
  body[3]: ExpressionStatement[32,45]
    expression: BinaryExpression[32,44] operator="/"
      left: BinaryExpression[32,40] operator="/"
        left: Identifier[32,33] name="f"
        right: Identifier[39,40] name="x"
      right: Literal[43,44] value=2 raw="2"
  body[4]: ExpressionStatement[46,55]
    expression: BinaryExpression[46,54] operator="*"
      left: Identifier[46,47] name="f"
      right: Identifier[53,54] name="x"
  body[5]: ExpressionStatement[56,65]
    expression: BinaryExpression[56,64] operator="%"
      left: Identifier[56,57] name="f"
      right: Identifier[63,64] name="x"
  body[6]: ExpressionStatement[66,76]
    expression: BinaryExpression[66,75] operator="**"
      left: Identifier[66,67] name="f"
      right: Identifier[74,75] name="x"
  body[7]: ExpressionStatement[77,86]
    expression: BinaryExpression[77,85] operator="&"
      left: Identifier[77,78] name="f"
      right: Identifier[84,85] name="x"
  body[8]: ExpressionStatement[87,97]
    expression: BinaryExpression[87,96] operator="=="
      left: Identifier[87,88] name="f"
      right: Identifier[95,96] name="x"
  body[9]: ExpressionStatement[98,109]
    expression: BinaryExpression[98,108] operator="!=="
      left: Identifier[98,99] name="f"
      right: Identifier[107,108] name="x"
  body[10]: ExpressionStatement[110,120]
    expression: LogicalExpression[110,119] operator="&&"
      left: Identifier[110,111] name="f"
      right: Identifier[118,119] name="x"
  body[11]: ExpressionStatement[121,131]
    expression: LogicalExpression[121,130] operator="??"
      left: Identifier[121,122] name="f"
      right: Identifier[129,130] name="x"
  body[12]: ExpressionStatement[132,142]
    expression: BinaryExpression[132,141] operator="in"
      left: Identifier[132,133] name="f"
      right: Identifier[140,141] name="x"
  body[13]: ExpressionStatement[143,161]
    expression: BinaryExpression[143,160] operator="instanceof"
      left: Identifier[143,144] name="f"
      right: Identifier[159,160] name="x"
  body[14]: ExpressionStatement[162,175]
    expression: ConditionalExpression[162,174]
      test: Identifier[162,163] name="f"
      consequent: Identifier[169,170] name="x"
      alternate: Identifier[173,174] name="y"
  body[15]: ExpressionStatement[176,187]
    expression: BinaryExpression[176,186] operator=">"
      left: BinaryExpression[176,181] operator="<"
        left: Identifier[176,177] name="a"
        right: Identifier[180,181] name="b"
      right: UnaryExpression[184,186] prefix operator="+"
        argument: Identifier[185,186] name="c"
  body[16]: ExpressionStatement[188,199]
    expression: BinaryExpression[188,198] operator=">"
      left: BinaryExpression[188,193] operator="<"
        left: Identifier[188,189] name="a"
        right: Identifier[192,193] name="b"
      right: UnaryExpression[196,198] prefix operator="-"
        argument: Identifier[197,198] name="c"
  body[17]: ExpressionStatement[200,212]
    expression: BinaryExpression[200,211] operator="/"
      left: Identifier[200,201] name="a"
      right: Identifier[210,211] name="d"
```

## prints {"mode":"beautify"}: code

```
f <= x;
f << x;
f / x;
f / x / 2;
f * x;
f % x;
f ** x;
f & x;
f == x;
f !== x;
f && x;
f ?? x;
f in x;
f instanceof x;
f ? x : y;
a < b > +c;
a < b > -c;
a / d;
```

## prints {"mode":"minify"}: code

```
f<=x;f<<x;f/x;f/x/2;f*x;f%x;f**x;f&x;f==x;f!==x;f&&x;f??x;f in x;f instanceof x;f?x:y;a<b>+c;a<b>-c;a/d;
```

## prints {"mode":"copy"}: code

```
f    <= x;
f    << x;
f    / x;
f   
/ x / 2;
f    * x;
f    % x;
f    ** x;
f    & x;
f    == x;
f    !== x;
f    && x;
f    ?? x;
f    in x;
f    instanceof x;
f    ? x : y;
a < b > +c;
a < b > -c;
a       / d;

```

## prints {"typescript":true,"mode":"beautify"}: code

```
(f<T>) <= x;
(f<T>) << x;
(f<T>) / x;
(f<T>) / x / 2;
(f<T>) * x;
(f<T>) % x;
(f<T>) ** x;
(f<T>) & x;
(f<T>) == x;
(f<T>) !== x;
f<T> && x;
f<T> ?? x;
(f<T>) in x;
(f<T>) instanceof x;
f<T> ? x : y;
(a < b) > +c;
(a < b) > -c;
(a<b, c>) / d;
```

## prints {"typescript":true,"mode":"minify"}: code

```
(f<T>)<=x;(f<T>)<<x;(f<T>)/x;(f<T>)/x/2;(f<T>)*x;(f<T>)%x;(f<T>)**x;(f<T>)&x;(f<T>)==x;(f<T>)!==x;f<T>&&x;f<T>??x;(f<T>)in x;(f<T>)instanceof x;f<T>?x:y;(a<b)>+c;(a<b)>-c;(a<b,c>)/d;
```
