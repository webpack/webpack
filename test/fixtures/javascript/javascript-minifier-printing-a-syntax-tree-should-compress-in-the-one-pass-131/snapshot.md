## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] if[19,21] ([22,23] name[23,24] ==/!=/===/!==[25,28] num[29,30] )[30,31] name[32,33] _=[34,36] string[37,40|38,39]="a" ;[40,41] else[42,46] if[47,49] ([50,51] name[51,52] ==/!=/===/!==[53,56] num[57,58] )[58,59] name[60,61] _=[62,64] string[65,68|66,67]="b" ;[68,69] else[70,74] name[75,76] _=[77,79] name[80,81] ;[81,82] if[83,85] ([86,87] name[87,88] ([88,89] )[89,90] )[90,91] name[92,93] _=[94,96] num[97,98] ;[98,99] else[100,104] name[105,106] _=[107,109] num[110,111] ;[111,112] return[113,119] [[120,121] name[121,122] ,[122,123] name[124,125] ?[126,127] name[128,129] =[130,131] num[132,133] :[134,135] name[136,137] =[138,139] num[140,141] ,[141,142] name[143,144] ?[145,146] name[147,148] =[149,150] num[151,152] :[153,154] name[155,156] _=[157,159] num[160,161] ,[161,162] name[163,164] ?[165,166] name[167,168] =[169,170] num[171,172] :[173,174] name[175,176] .[176,177] name[177,178] =[179,180] num[181,182] ][182,183] }[184,185] end=185
```

## parses: tree

```
Program[0,185] sourceType="module"
  body: FunctionDeclaration[0,185]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="e"
    params[1]: Identifier[14,15] name="t"
    body: BlockStatement[17,185]
      body[0]: IfStatement[19,82]
        test: BinaryExpression[23,30] operator="==="
          left: Identifier[23,24] name="e"
          right: Literal[29,30] value=7 raw="7"
        consequent: ExpressionStatement[32,41]
          expression: AssignmentExpression[32,40] operator="+="
            left: Identifier[32,33] name="t"
            right: Literal[37,40] value="a" raw="\"a\""
        alternate: IfStatement[47,82]
          test: BinaryExpression[51,58] operator="==="
            left: Identifier[51,52] name="e"
            right: Literal[57,58] value=8 raw="8"
          consequent: ExpressionStatement[60,69]
            expression: AssignmentExpression[60,68] operator="+="
              left: Identifier[60,61] name="t"
              right: Literal[65,68] value="b" raw="\"b\""
          alternate: ExpressionStatement[75,82]
            expression: AssignmentExpression[75,81] operator="+="
              left: Identifier[75,76] name="t"
              right: Identifier[80,81] name="e"
      body[1]: IfStatement[83,112]
        test: CallExpression[87,90]
          callee: Identifier[87,88] name="e"
        consequent: ExpressionStatement[92,99]
          expression: AssignmentExpression[92,98] operator="+="
            left: Identifier[92,93] name="t"
            right: Literal[97,98] value=1 raw="1"
        alternate: ExpressionStatement[105,112]
          expression: AssignmentExpression[105,111] operator="+="
            left: Identifier[105,106] name="t"
            right: Literal[110,111] value=2 raw="2"
      body[2]: ReturnStatement[113,183]
        argument: ArrayExpression[120,183]
          elements[0]: Identifier[121,122] name="t"
          elements[1]: ConditionalExpression[124,141]
            test: Identifier[124,125] name="e"
            consequent: AssignmentExpression[128,133] operator="="
              left: Identifier[128,129] name="t"
              right: Literal[132,133] value=1 raw="1"
            alternate: AssignmentExpression[136,141] operator="="
              left: Identifier[136,137] name="t"
              right: Literal[140,141] value=2 raw="2"
          elements[2]: ConditionalExpression[143,161]
            test: Identifier[143,144] name="e"
            consequent: AssignmentExpression[147,152] operator="="
              left: Identifier[147,148] name="t"
              right: Literal[151,152] value=1 raw="1"
            alternate: AssignmentExpression[155,161] operator="+="
              left: Identifier[155,156] name="t"
              right: Literal[160,161] value=2 raw="2"
          elements[3]: ConditionalExpression[163,182]
            test: Identifier[163,164] name="e"
            consequent: AssignmentExpression[167,172] operator="="
              left: Identifier[167,168] name="t"
              right: Literal[171,172] value=1 raw="1"
            alternate: AssignmentExpression[175,182] operator="="
              left: MemberExpression[175,178]
                object: Identifier[175,176] name="o"
                property: Identifier[177,178] name="t"
              right: Literal[181,182] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(e, t) {
  if (e === 7) t += "a"; else if (e === 8) t += "b"; else t += e;
  if (e()) t += 1; else t += 2;
  return [t, e ? t = 1 : t = 2, e ? t = 1 : t += 2, e ? t = 1 : o.t = 2];
}
```

## prints {"mode":"minify"}: code

```
function f(e,t){if(e===7)t+="a";else if(e===8)t+="b";else t+=e;if(e())t+=1;else t+=2;return[t,e?t=1:t=2,e?t=1:t+=2,e?t=1:o.t=2]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(e,t){t+=e===7?"a":e===8?"b":e,e()?t+=1:t+=2;return[t,t=e?1:2,e?t=1:t+=2,e?1:o.t=2]}
```

## prints {"mode":"copy"}: code

```
function f(e, t) { if (e === 7) t += "a"; else if (e === 8) t += "b"; else t += e; if (e()) t += 1; else t += 2; return [t, e ? t = 1 : t = 2, e ? t = 1 : t += 2, e ? t = 1 : o.t = 2] }
```
