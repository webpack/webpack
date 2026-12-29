## blanks: code

```
;                               
 x;
a?.b            (c);
;                                     
const f =    (x   ) => foo            (x);
const result = flag ? (x        )         => foo            (x) : fallback;
const g = async    (x   ) => x << 1;
const shifted = a << b;

```

## tokenizes: tokens

```
;[0,1] name[34,35] ;[35,36] name[37,38] ?.[38,40] name[40,41] ([53,54] name[54,55] )[55,56] ;[56,57] ;[58,59] const[97,102] name[103,104] =[105,106] ([110,111] name[111,112] )[115,116] =>[117,119] name[120,123] ([135,136] name[136,137] )[137,138] ;[138,139] const[140,145] name[146,152] =[153,154] name[155,159] ?[160,161] ([162,163] name[163,164] )[172,173] =>[182,184] name[185,188] ([200,201] name[201,202] )[202,203] :[204,205] name[206,214] ;[214,215] const[216,221] name[222,223] =[224,225] name[226,231] ([235,236] name[236,237] )[240,241] =>[242,244] name[245,246] <</>>/>>>[247,249] num[250,251] ;[251,252] const[253,258] name[259,266] =[267,268] name[269,270] <</>>/>>>[271,273] name[274,275] ;[275,276] end=277
```

## parses: tree

```
Program[0,277] sourceType="module"
  body[0]: ExpressionStatement[34,36]
    expression: Identifier[34,35] name="x"
  body[1]: ExpressionStatement[37,57]
    expression: ChainExpression[37,56]
      expression: CallExpression[37,56]
        callee: MemberExpression[37,41] optional
          object: Identifier[37,38] name="a"
          property: Identifier[40,41] name="b"
        arguments: Identifier[54,55] name="c"
  body[2]: VariableDeclaration[97,139] kind="const"
    declarations: VariableDeclarator[103,138]
      id: Identifier[103,104] name="f"
      init: ArrowFunctionExpression[110,138] expression
        params: Identifier[111,112] name="x"
        body: CallExpression[120,138]
          callee: Identifier[120,123] name="foo"
          arguments: Identifier[136,137] name="x"
  body[3]: VariableDeclaration[140,215] kind="const"
    declarations: VariableDeclarator[146,214]
      id: Identifier[146,152] name="result"
      init: ConditionalExpression[155,214]
        test: Identifier[155,159] name="flag"
        consequent: ArrowFunctionExpression[162,203] expression
          params: Identifier[163,164] name="x"
          body: CallExpression[185,203]
            callee: Identifier[185,188] name="foo"
            arguments: Identifier[201,202] name="x"
        alternate: Identifier[206,214] name="fallback"
  body[4]: VariableDeclaration[216,252] kind="const"
    declarations: VariableDeclarator[222,251]
      id: Identifier[222,223] name="g"
      init: ArrowFunctionExpression[226,251] expression async
        params: Identifier[236,237] name="x"
        body: BinaryExpression[245,251] operator="<<"
          left: Identifier[245,246] name="x"
          right: Literal[250,251] value=1 raw="1"
  body[5]: VariableDeclaration[253,276] kind="const"
    declarations: VariableDeclarator[259,275]
      id: Identifier[259,266] name="shifted"
      init: BinaryExpression[269,275] operator="<<"
        left: Identifier[269,270] name="a"
        right: Identifier[274,275] name="b"
```

## prints {"mode":"beautify"}: code

```
x;
a?.b(c);
const f = (x) => foo(x);
const result = flag ? (x) => foo(x) : fallback;
const g = async (x) => x << 1;
const shifted = a << b;
```

## prints {"mode":"minify"}: code

```
x;a?.b(c);const f=x=>foo(x);const result=flag?x=>foo(x):fallback;const g=async x=>x<<1;const shifted=a<<b;
```

## prints {"mode":"copy"}: code

```
;                               
 x;
a?.b            (c);
;                                     
const f =    (x   ) => foo            (x);
const result = flag ? (x        )         => foo            (x) : fallback;
const g = async    (x   ) => x << 1;
const shifted = a << b;

```
