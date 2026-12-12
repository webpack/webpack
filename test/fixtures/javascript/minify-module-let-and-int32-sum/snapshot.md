## tokenizes: tokens

```
export[0,6] name[7,10] name[11,16] =[17,18] num[19,20] ;[20,21] name[22,25] name[26,31] =[32,33] num[34,35] ;[35,36] name[37,44] .[44,45] name[45,48] ([48,49] name[49,54] *[55,56] name[57,62] )[62,63] ;[63,64] export[65,71] function[72,80] name[81,88] ([88,89] name[89,94] )[94,95] {[96,97] return[99,105] [[106,107] ([107,108] name[108,113] <</>>/>>>[114,116] num[117,118] )[118,119] +/-[120,121] num[122,123] ,[123,124] num[125,126] +/-[127,128] ([129,130] name[130,135] &[136,137] num[138,139] )[139,140] ,[140,141] ([142,143] name[143,148] <</>>/>>>[149,151] num[152,153] )[153,154] +/-[155,156] num[157,158] ][158,159] ;[159,160] }[161,162] name[163,170] .[170,171] name[171,174] ([174,175] name[175,182] ([182,183] num[183,184] )[184,185] )[185,186] ;[186,187] end=188
```

## parses: tree

```
Program[0,188] sourceType="module"
  body[0]: ExportNamedDeclaration[0,21]
    declaration: VariableDeclaration[7,21] kind="let"
      declarations: VariableDeclarator[11,20]
        id: Identifier[11,16] name="ratio"
        init: Literal[19,20] value=2 raw="2"
  body[1]: VariableDeclaration[22,36] kind="let"
    declarations: VariableDeclarator[26,35]
      id: Identifier[26,31] name="scale"
      init: Literal[34,35] value=3 raw="3"
  body[2]: ExpressionStatement[37,64]
    expression: CallExpression[37,63]
      callee: MemberExpression[37,48]
        object: Identifier[37,44] name="console"
        property: Identifier[45,48] name="log"
      arguments: BinaryExpression[49,62] operator="*"
        left: Identifier[49,54] name="ratio"
        right: Identifier[57,62] name="scale"
  body[3]: ExportNamedDeclaration[65,162]
    declaration: FunctionDeclaration[72,162]
      id: Identifier[81,88] name="offsets"
      params: Identifier[89,94] name="index"
      body: BlockStatement[96,162]
        body: ReturnStatement[99,160]
          argument: ArrayExpression[106,159]
            elements[0]: BinaryExpression[107,123] operator="+"
              left: BinaryExpression[108,118] operator="<<"
                left: Identifier[108,113] name="index"
                right: Literal[117,118] value=2 raw="2"
              right: Literal[122,123] value=0 raw="0"
            elements[1]: BinaryExpression[125,140] operator="+"
              left: Literal[125,126] value=0 raw="0"
              right: BinaryExpression[130,139] operator="&"
                left: Identifier[130,135] name="index"
                right: Literal[138,139] value=3 raw="3"
            elements[2]: BinaryExpression[142,158] operator="-"
              left: BinaryExpression[143,153] operator=">>"
                left: Identifier[143,148] name="index"
                right: Literal[152,153] value=1 raw="1"
              right: Literal[157,158] value=0 raw="0"
  body[4]: ExpressionStatement[163,187]
    expression: CallExpression[163,186]
      callee: MemberExpression[163,174]
        object: Identifier[163,170] name="console"
        property: Identifier[171,174] name="log"
      arguments: CallExpression[175,185]
        callee: Identifier[175,182] name="offsets"
        arguments: Literal[183,184] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
export let ratio = 2;
let scale = 3;
console.log(ratio * scale);
export function offsets(index) {
  return [(index << 2) + 0, 0 + (index & 3), (index >> 1) - 0];
}
console.log(offsets(5));
```

## prints {"mode":"minify"}: code

```
export let ratio=2;let scale=3;console.log(ratio*scale);export function offsets(index){return[(index<<2)+0,0+(index&3),(index>>1)-0]}console.log(offsets(5));
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
export let ratio=2;console.log(6);export function offsets(index){return[index<<2,index&3,index>>1]}console.log(offsets(5));
```

## prints {"mode":"copy"}: code

```
export let ratio = 2;
let scale = 3;
console.log(ratio * scale);
export function offsets(index) {
	return [(index << 2) + 0, 0 + (index & 3), (index >> 1) - 0];
}
console.log(offsets(5));

```
