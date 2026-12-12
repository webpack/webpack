## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[20,21] return[21,27] [[27,28] string[28,31|29,30]="a" ,[31,32] string[32,35|33,34]="b" ][35,36] .[36,37] name[37,41] ([41,42] name[42,43] )[43,44] }[44,45] export[45,51] const[52,57] name[58,59] =[59,60] name[60,66] .[66,67] name[67,71] ([71,72] {[72,73] name[73,74] :[74,75] num[75,76] ,[76,77] num[77,87] :[87,88] num[88,89] ,[89,90] num[90,100] :[100,101] num[101,102] }[102,103] )[103,104] ,[104,105] name[105,106] =[106,107] [[107,108] num[108,109] ,[109,110] void[110,114] num[115,116] ][116,117] .[117,118] name[118,122] ([122,123] void[123,127] num[128,129] )[129,130] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body[0]: ExportNamedDeclaration[0,45]
    declaration: FunctionDeclaration[7,45]
      id: Identifier[16,17] name="f"
      params: Identifier[18,19] name="s"
      body: BlockStatement[20,45]
        body: ReturnStatement[21,44]
          argument: CallExpression[27,44]
            callee: MemberExpression[27,41]
              object: ArrayExpression[27,36]
                elements[0]: Literal[28,31] value="a" raw="\"a\""
                elements[1]: Literal[32,35] value="b" raw="\"b\""
              property: Identifier[37,41] name="join"
            arguments: Identifier[42,43] name="s"
  body[1]: ExportNamedDeclaration[45,130]
    declaration: VariableDeclaration[52,130] kind="const"
      declarations[0]: VariableDeclarator[58,104]
        id: Identifier[58,59] name="k"
        init: CallExpression[60,104]
          callee: MemberExpression[60,71]
            object: Identifier[60,66] name="Object"
            property: Identifier[67,71] name="keys"
          arguments: ObjectExpression[72,103]
            properties[0]: Property[73,76] kind="init"
              key: Identifier[73,74] name="b"
              value: Literal[75,76] value=1 raw="1"
            properties[1]: Property[77,89] kind="init"
              key: Literal[77,87] value=4294967295 raw="4294967295"
              value: Literal[88,89] value=2 raw="2"
            properties[2]: Property[90,102] kind="init"
              key: Literal[90,100] value=4294967294 raw="4294967294"
              value: Literal[101,102] value=3 raw="3"
      declarations[1]: VariableDeclarator[105,130]
        id: Identifier[105,106] name="j"
        init: CallExpression[107,130]
          callee: MemberExpression[107,122]
            object: ArrayExpression[107,117]
              elements[0]: Literal[108,109] value=1 raw="1"
              elements[1]: UnaryExpression[110,116] prefix operator="void"
                argument: Literal[115,116] value=0 raw="0"
            property: Identifier[118,122] name="join"
          arguments: UnaryExpression[123,129] prefix operator="void"
            argument: Literal[128,129] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
export function f(s) {
  return ["a", "b"].join(s);
}
export const k = Object.keys({ b: 1, 4294967295: 2, 4294967294: 3 }),
j = [1, void 0].join(void 0);
```

## prints {"mode":"minify"}: code

```
export function f(s){return["a","b"].join(s)}export const k=Object.keys({b:1,4294967295:2,4294967294:3}),j=[1,void 0].join(void 0);
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function f(o){return["a","b"].join(o)}export const k=["4294967294","b","4294967295"],j="1,";
```

## prints {"mode":"copy"}: code

```
export function f(s){return["a","b"].join(s)}export const k=Object.keys({b:1,4294967295:2,4294967294:3}),j=[1,void 0].join(void 0)
```
