## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] return[21,27] ([28,29] name[29,34] ([35,36] name[36,41] )[41,42] )[42,43] ;[43,44] }[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: FunctionDeclaration[0,46] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,46]
      body: ReturnStatement[21,44]
        argument: AwaitExpression[29,42]
          argument: Identifier[36,41] name="value"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  return await value;
}
```

## prints {"mode":"minify"}: code

```
async function f(){return await value}
```

## prints {"mode":"copy"}: code

```
async function f() { return (await (value)); }
```
