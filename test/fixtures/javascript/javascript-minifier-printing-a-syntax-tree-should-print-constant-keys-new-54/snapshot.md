## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] ,[19,20] name[20,21] )[21,22] {[22,23] return[23,29] name[30,31] ?[31,32] false[32,37] :[37,38] name[38,39] ([39,40] num[40,41] )[41,42] }[42,43] export[43,49] function[50,58] name[59,60] ([60,61] name[61,62] ,[62,63] name[63,64] ,[64,65] name[65,66] ,[66,67] name[67,68] )[68,69] {[69,70] if[70,72] ([72,73] name[73,74] ?[74,75] true[75,79] :[79,80] name[80,81] ([81,82] num[82,83] )[83,84] )[84,85] name[85,86] ([86,87] num[87,88] )[88,89] ;[89,90] if[90,92] ([92,93] name[93,94] ?[94,95] name[95,96] ([96,97] num[97,98] )[98,99] :[99,100] false[100,105] )[105,106] name[106,107] ([107,108] num[108,109] )[109,110] ;[110,111] if[111,113] ([113,114] name[114,115] ?[115,116] name[116,117] ([117,118] num[118,119] )[119,120] :[120,121] true[121,125] )[125,126] name[126,127] ([127,128] num[128,129] )[129,130] ;[130,131] return[131,137] name[138,139] ?[139,140] false[140,145] :[145,146] name[146,147] ||[147,149] name[149,150] }[150,151] end=151
```

## parses: tree

```
Program[0,151] sourceType="module"
  body[0]: ExportNamedDeclaration[0,43]
    declaration: FunctionDeclaration[7,43]
      id: Identifier[16,17] name="f"
      params[0]: Identifier[18,19] name="a"
      params[1]: Identifier[20,21] name="l"
      body: BlockStatement[22,43]
        body: ReturnStatement[23,42]
          argument: ConditionalExpression[30,42]
            test: Identifier[30,31] name="a"
            consequent: Literal[32,37] value=false raw="false"
            alternate: CallExpression[38,42]
              callee: Identifier[38,39] name="l"
              arguments: Literal[40,41] value=1 raw="1"
  body[1]: ExportNamedDeclaration[43,151]
    declaration: FunctionDeclaration[50,151]
      id: Identifier[59,60] name="g"
      params[0]: Identifier[61,62] name="a"
      params[1]: Identifier[63,64] name="l"
      params[2]: Identifier[65,66] name="b"
      params[3]: Identifier[67,68] name="c"
      body: BlockStatement[69,151]
        body[0]: IfStatement[70,90]
          test: ConditionalExpression[73,84]
            test: Identifier[73,74] name="a"
            consequent: Literal[75,79] value=true raw="true"
            alternate: CallExpression[80,84]
              callee: Identifier[80,81] name="l"
              arguments: Literal[82,83] value=1 raw="1"
          consequent: ExpressionStatement[85,90]
            expression: CallExpression[85,89]
              callee: Identifier[85,86] name="l"
              arguments: Literal[87,88] value=2 raw="2"
        body[1]: IfStatement[90,111]
          test: ConditionalExpression[93,105]
            test: Identifier[93,94] name="a"
            consequent: CallExpression[95,99]
              callee: Identifier[95,96] name="l"
              arguments: Literal[97,98] value=3 raw="3"
            alternate: Literal[100,105] value=false raw="false"
          consequent: ExpressionStatement[106,111]
            expression: CallExpression[106,110]
              callee: Identifier[106,107] name="l"
              arguments: Literal[108,109] value=4 raw="4"
        body[2]: IfStatement[111,131]
          test: ConditionalExpression[114,125]
            test: Identifier[114,115] name="a"
            consequent: CallExpression[116,120]
              callee: Identifier[116,117] name="l"
              arguments: Literal[118,119] value=5 raw="5"
            alternate: Literal[121,125] value=true raw="true"
          consequent: ExpressionStatement[126,131]
            expression: CallExpression[126,130]
              callee: Identifier[126,127] name="l"
              arguments: Literal[128,129] value=6 raw="6"
        body[3]: ReturnStatement[131,150]
          argument: ConditionalExpression[138,150]
            test: Identifier[138,139] name="a"
            consequent: Literal[140,145] value=false raw="false"
            alternate: LogicalExpression[146,150] operator="||"
              left: Identifier[146,147] name="b"
              right: Identifier[149,150] name="c"
```

## prints {"mode":"beautify"}: code

```
export function f(a, l) {
  return a ? false : l(1);
}
export function g(a, l, b, c) {
  if (a ? true : l(1)) l(2);
  if (a ? l(3) : false) l(4);
  if (a ? l(5) : true) l(6);
  return a ? false : b || c;
}
```

## prints {"mode":"minify"}: code

```
export function f(a,l){return a?false:l(1)}export function g(a,l,b,c){if(a?true:l(1))l(2);if(a?l(3):false)l(4);if(a?l(5):true)l(6);return a?false:b||c}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function f(l,a){return!l&&a(1)}export function g(l,a,e,r){if(l||a(1))a(2);l&&a(3)&&a(4);if(!l||a(5))a(6);return l?!1:e||r}
```

## prints {"mode":"copy"}: code

```
export function f(a,l){return a?false:l(1)}export function g(a,l,b,c){if(a?true:l(1))l(2);if(a?l(3):false)l(4);if(a?l(5):true)l(6);return a?false:b||c}
```
