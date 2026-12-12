## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[20,21] const[21,26] name[27,28] =[28,29] comment[29,42|31,40|29,31]/* name[42,43] ([43,44] string[44,47|45,46]="i" ,[47,48] [[48,49] ][49,50] )[50,51] ;[51,52] return[52,58] comment[59,72|61,70|59,61]/* name[72,73] ([73,74] string[74,77|75,76]="d" ,[77,78] [[78,79] comment[79,92|81,90|79,81]/* name[92,93] ([93,94] string[94,97|95,96]="b" ,[97,98] [[98,99] ][99,100] )[100,101] ,[101,102] name[102,103] ][103,104] )[104,105] }[105,106] export[106,112] function[113,121] name[122,123] ([123,124] name[124,125] ,[125,126] name[126,127] )[127,128] {[128,129] const[129,134] name[135,136] =[136,137] comment[137,150|139,148|137,139]/* name[150,151] ([151,152] string[152,155|153,154]="i" ,[155,156] [[156,157] ][157,158] )[158,159] ;[159,160] return[160,166] name[167,168] ([168,169] string[169,172|170,171]="d" ,[172,173] [[173,174] name[174,175] ([175,176] string[176,179|177,178]="b" )[179,180] ,[180,181] name[181,182] ][182,183] )[183,184] }[184,185] end=185
```

## parses: tree

```
Program[0,185] sourceType="module"
  body[0]: ExportNamedDeclaration[0,106]
    declaration: FunctionDeclaration[7,106]
      id: Identifier[16,17] name="r"
      params: Identifier[18,19] name="j"
      body: BlockStatement[20,106]
        body[0]: VariableDeclaration[21,52] kind="const"
          declarations: VariableDeclarator[27,51]
            id: Identifier[27,28] name="i"
            init: CallExpression[42,51]
              callee: Identifier[42,43] name="j"
              arguments[0]: Literal[44,47] value="i" raw="\"i\""
              arguments[1]: ArrayExpression[48,50]
        body[1]: ReturnStatement[52,105]
          argument: CallExpression[72,105]
            callee: Identifier[72,73] name="j"
            arguments[0]: Literal[74,77] value="d" raw="\"d\""
            arguments[1]: ArrayExpression[78,104]
              elements[0]: CallExpression[92,101]
                callee: Identifier[92,93] name="j"
                arguments[0]: Literal[94,97] value="b" raw="\"b\""
                arguments[1]: ArrayExpression[98,100]
              elements[1]: Identifier[102,103] name="i"
  body[1]: ExportNamedDeclaration[106,185]
    declaration: FunctionDeclaration[113,185]
      id: Identifier[122,123] name="s"
      params[0]: Identifier[124,125] name="j"
      params[1]: Identifier[126,127] name="l"
      body: BlockStatement[128,185]
        body[0]: VariableDeclaration[129,160] kind="const"
          declarations: VariableDeclarator[135,159]
            id: Identifier[135,136] name="i"
            init: CallExpression[150,159]
              callee: Identifier[150,151] name="j"
              arguments[0]: Literal[152,155] value="i" raw="\"i\""
              arguments[1]: ArrayExpression[156,158]
        body[1]: ReturnStatement[160,184]
          argument: CallExpression[167,184]
            callee: Identifier[167,168] name="j"
            arguments[0]: Literal[169,172] value="d" raw="\"d\""
            arguments[1]: ArrayExpression[173,183]
              elements[0]: CallExpression[174,180]
                callee: Identifier[174,175] name="l"
                arguments: Literal[176,179] value="b" raw="\"b\""
              elements[1]: Identifier[181,182] name="i"
```

## prints {"mode":"beautify"}: code

```
export function r(j) {
  const i = j("i", []);
  return j("d", [j("b", []), i]);
}
export function s(j, l) {
  const i = j("i", []);
  return j("d", [l("b"), i]);
}
```

## prints {"mode":"minify"}: code

```
export function r(j){const i=j("i",[]);return j("d",[j("b",[]),i])}export function s(j,l){const i=j("i",[]);return j("d",[l("b"),i])}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function r(i){return i("d",[i("b",[]),i("i",[])])}export function s(i,n){let t=i("i",[]);return i("d",[n("b"),t])}
```

## prints {"mode":"copy"}: code

```
export function r(j){const i=/*#__PURE__*/j("i",[]);return /*#__PURE__*/j("d",[/*#__PURE__*/j("b",[]),i])}export function s(j,l){const i=/*#__PURE__*/j("i",[]);return j("d",[l("b"),i])}
```
