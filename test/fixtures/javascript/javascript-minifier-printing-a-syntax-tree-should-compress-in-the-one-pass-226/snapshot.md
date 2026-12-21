## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] [[20,21] typeof[21,27] name[28,29] ==/!=/===/!==[29,31] string[31,42|32,41]="undefined" ,[42,43] string[43,54|44,53]="undefined" ==/!=/===/!==[54,57] typeof[57,63] name[64,65] .[65,66] name[66,67] ,[67,68] typeof[68,74] name[75,76] ([76,77] )[77,78] ==/!=/===/!==[78,80] string[80,91|81,90]="undefined" ,[91,92] typeof[92,98] name[99,100] </>/<=/>=[100,101] string[101,104|102,103]="u" ][104,105] }[105,106] end=106
```

## parses: tree

```
Program[0,106] sourceType="module"
  body: FunctionDeclaration[0,106]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,106]
      body: ReturnStatement[14,105]
        argument: ArrayExpression[20,105]
          elements[0]: BinaryExpression[21,42] operator="=="
            left: UnaryExpression[21,29] prefix operator="typeof"
              argument: Identifier[28,29] name="a"
            right: Literal[31,42] value="undefined" raw="\"undefined\""
          elements[1]: BinaryExpression[43,67] operator="!=="
            left: Literal[43,54] value="undefined" raw="\"undefined\""
            right: UnaryExpression[57,67] prefix operator="typeof"
              argument: MemberExpression[64,67]
                object: Identifier[64,65] name="a"
                property: Identifier[66,67] name="b"
          elements[2]: BinaryExpression[68,91] operator="!="
            left: UnaryExpression[68,78] prefix operator="typeof"
              argument: CallExpression[75,78]
                callee: Identifier[75,76] name="g"
            right: Literal[80,91] value="undefined" raw="\"undefined\""
          elements[3]: BinaryExpression[92,104] operator=">"
            left: UnaryExpression[92,100] prefix operator="typeof"
              argument: Identifier[99,100] name="c"
            right: Literal[101,104] value="u" raw="\"u\""
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  return [
    typeof a == "undefined",
    "undefined" !== typeof a.b,
    typeof g() != "undefined",
    typeof c > "u"
  ];
}
```

## prints {"mode":"minify"}: code

```
function f(a){return[typeof a=="undefined","undefined"!==typeof a.b,typeof g()!="undefined",typeof c>"u"]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(e){return[typeof e>"u",typeof e.b<"u",typeof g()<"u",typeof c>"u"]}
```

## prints {"mode":"copy"}: code

```
function f(a){return[typeof a=="undefined","undefined"!==typeof a.b,typeof g()!="undefined",typeof c>"u"]}
```
