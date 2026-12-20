## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] name[24,28] ([28,29] )[29,30] {[31,32] return[35,41] {[42,43] name[48,54] :[54,55] comment[56,74|58,74|56,58]// new[81,84] name[85,97] ([97,98] [[98,99] num[106,107] ,[107,108] num[109,110] ,[110,111] num[118,119] ,[119,120] num[121,122] ,[122,123] num[130,131] ,[131,132] num[133,134] ,[134,135] num[142,143] ,[143,144] num[145,146] ][151,152] )[152,153] ,[153,154] }[157,158] ;[158,159] }[160,161] end=162
```

## parses: tree

```
Program[0,162] sourceType="module"
  body: ExportDefaultDeclaration[0,161]
    declaration: FunctionDeclaration[15,161]
      id: Identifier[24,28] name="test"
      body: BlockStatement[31,161]
        body: ReturnStatement[35,159]
          argument: ObjectExpression[42,158]
            properties: Property[48,153] kind="init"
              key: Identifier[48,54] name="matrix"
              value: NewExpression[81,153]
                callee: Identifier[85,97] name="Float32Array"
                arguments: ArrayExpression[98,152]
                  elements[0]: Literal[106,107] value=0 raw="0"
                  elements[1]: Literal[109,110] value=0 raw="0"
                  elements[2]: Literal[118,119] value=1 raw="1"
                  elements[3]: Literal[121,122] value=0 raw="0"
                  elements[4]: Literal[130,131] value=1 raw="1"
                  elements[5]: Literal[133,134] value=1 raw="1"
                  elements[6]: Literal[142,143] value=0 raw="0"
                  elements[7]: Literal[145,146] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export default function test() {
  return {
    matrix: new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]),
  };
}
```

## prints {"mode":"minify"}: code

```
export default function test(){return{matrix:new Float32Array([0,0,1,0,1,1,0,1])}}
```

## prints {"mode":"copy"}: code

```
export default function test() {
  return {
    matrix: // prettier-ignore
      new Float32Array([
      0, 0,
      1, 0,
      1, 1,
      0, 1
    ]),
  };
}

```
