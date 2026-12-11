## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] typeof[19,25] name[26,27] ==/!=/===/!==[27,29] string[29,37|30,36]="object" &&[37,39] name[39,40] ==/!=/===/!==[40,43] null[43,47] )[47,48] name[48,49] ([49,50] )[50,51] ;[51,52] return[52,58] [[58,59] typeof[59,65] name[66,67] ==/!=/===/!==[67,70] string[70,78|71,77]="object" &&[78,80] null[80,84] ==/!=/===/!==[84,86] name[86,87] ,[87,88] typeof[88,94] name[95,96] ==/!=/===/!==[96,98] string[98,106|99,105]="object" ||[106,108] name[108,109] ==/!=/===/!==[109,112] null[112,116] ,[116,117] typeof[117,123] name[124,125] ==/!=/===/!==[125,127] string[127,135|128,134]="object" &&[135,137] name[137,138] ==/!=/===/!==[138,141] null[141,145] ,[145,146] typeof[146,152] name[153,154] ==/!=/===/!==[154,156] string[156,166|157,165]="function" &&[166,168] name[168,169] ==/!=/===/!==[169,172] null[172,176] ][176,177] }[177,178] end=178
```

## parses: tree

```
Program[0,178] sourceType="module"
  body: FunctionDeclaration[0,178]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="o"
    params[1]: Identifier[13,14] name="p"
    body: BlockStatement[15,178]
      body[0]: IfStatement[16,52]
        test: LogicalExpression[19,47] operator="&&"
          left: BinaryExpression[19,37] operator="=="
            left: UnaryExpression[19,27] prefix operator="typeof"
              argument: Identifier[26,27] name="o"
            right: Literal[29,37] value="object" raw="\"object\""
          right: BinaryExpression[39,47] operator="!=="
            left: Identifier[39,40] name="o"
            right: Literal[43,47] raw="null"
        consequent: ExpressionStatement[48,52]
          expression: CallExpression[48,51]
            callee: Identifier[48,49] name="g"
      body[1]: ReturnStatement[52,177]
        argument: ArrayExpression[58,177]
          elements[0]: LogicalExpression[59,87] operator="&&"
            left: BinaryExpression[59,78] operator="==="
              left: UnaryExpression[59,67] prefix operator="typeof"
                argument: Identifier[66,67] name="o"
              right: Literal[70,78] value="object" raw="\"object\""
            right: BinaryExpression[80,87] operator="!="
              left: Literal[80,84] raw="null"
              right: Identifier[86,87] name="o"
          elements[1]: LogicalExpression[88,116] operator="||"
            left: BinaryExpression[88,106] operator="!="
              left: UnaryExpression[88,96] prefix operator="typeof"
                argument: Identifier[95,96] name="o"
              right: Literal[98,106] value="object" raw="\"object\""
            right: BinaryExpression[108,116] operator="==="
              left: Identifier[108,109] name="o"
              right: Literal[112,116] raw="null"
          elements[2]: LogicalExpression[117,145] operator="&&"
            left: BinaryExpression[117,135] operator="=="
              left: UnaryExpression[117,125] prefix operator="typeof"
                argument: Identifier[124,125] name="o"
              right: Literal[127,135] value="object" raw="\"object\""
            right: BinaryExpression[137,145] operator="!=="
              left: Identifier[137,138] name="p"
              right: Literal[141,145] raw="null"
          elements[3]: LogicalExpression[146,176] operator="&&"
            left: BinaryExpression[146,166] operator="=="
              left: UnaryExpression[146,154] prefix operator="typeof"
                argument: Identifier[153,154] name="o"
              right: Literal[156,166] value="function" raw="\"function\""
            right: BinaryExpression[168,176] operator="!=="
              left: Identifier[168,169] name="o"
              right: Literal[172,176] raw="null"
```

## prints {"mode":"beautify"}: code

```
function f(o, p) {
  if (typeof o == "object" && o !== null) g();
  return [
    typeof o === "object" && null != o,
    typeof o != "object" || o === null,
    typeof o == "object" && p !== null,
    typeof o == "function" && o !== null
  ];
}
```

## prints {"mode":"minify"}: code

```
function f(o,p){if(typeof o=="object"&&o!==null)g();return[typeof o==="object"&&null!=o,typeof o!="object"||o===null,typeof o=="object"&&p!==null,typeof o=="function"&&o!==null]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(o,t){return"object"==typeof o&&o&&g(),["object"==typeof o&&!!o,"object"!=typeof o||!o,"object"==typeof o&&t!==null,"function"==typeof o&&o!==null]}
```

## prints {"mode":"copy"}: code

```
function f(o,p){if(typeof o=="object"&&o!==null)g();return[typeof o==="object"&&null!=o,typeof o!="object"||o===null,typeof o=="object"&&p!==null,typeof o=="function"&&o!==null]}
```
