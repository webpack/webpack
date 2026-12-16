## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] {[10,11] name[24,29] name[30,31] ([31,32] )[32,33] {[34,35] return[52,58] name[59,64] name[65,68] ([68,69] num[69,70] +/-[71,72] num[73,74] )[74,75] ;[75,76] }[89,90] ,[90,91] name[104,108] :[108,109] name[110,115] function[116,124] ([124,125] )[125,126] {[127,128] return[145,151] name[152,157] name[158,161] ([161,162] num[162,163] +/-[164,165] num[166,167] )[167,168] ;[168,169] }[182,183] }[192,193] ;[193,194] end=195
```

## parses: tree

```
Program[0,195] sourceType="module"
  body: VariableDeclaration[0,194] kind="var"
    declarations: VariableDeclarator[4,193]
      id: Identifier[4,7] name="obj"
      init: ObjectExpression[10,193]
        properties[0]: Property[24,90] method kind="init"
          key: Identifier[30,31] name="a"
          value: FunctionExpression[31,90] async
            body: BlockStatement[34,90]
              body: ReturnStatement[52,76]
                argument: AwaitExpression[59,75]
                  argument: CallExpression[65,75]
                    callee: Identifier[65,68] name="foo"
                    arguments: BinaryExpression[69,74] operator="+"
                      left: Literal[69,70] value=1 raw="1"
                      right: Literal[73,74] value=0 raw="0"
        properties[1]: Property[104,183] kind="init"
          key: Identifier[104,108] name="anon"
          value: FunctionExpression[110,183] async
            body: BlockStatement[127,183]
              body: ReturnStatement[145,169]
                argument: AwaitExpression[152,168]
                  argument: CallExpression[158,168]
                    callee: Identifier[158,161] name="foo"
                    arguments: BinaryExpression[162,167] operator="+"
                      left: Literal[162,163] value=2 raw="2"
                      right: Literal[166,167] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var obj =
  {
    async a() {
      return await foo(1 + 0);
    },
    anon: async function() {
      return await foo(2 + 0);
    }
  };
```

## prints {"mode":"minify"}: code

```
var obj={async a(){return await foo(1+0)},anon:async function(){return await foo(2+0)}};
```

## prints {"mode":"minify","compress":{"defaults":false,"arrows":true,"unsafe_arrows":true,"ecma":2015,"evaluate":true},"mangle":false}: code

```
var obj={a:async()=>await foo(1),anon:async()=>await foo(2)};
```

## prints {"mode":"copy"}: code

```
var obj = {
            async a() {
                return await foo(1 + 0);
            },
            anon: async function() {
                return await foo(2 + 0);
            }
        };

```
