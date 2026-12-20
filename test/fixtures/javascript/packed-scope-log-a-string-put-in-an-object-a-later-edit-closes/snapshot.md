## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] name[17,18] ([18,19] string[19,25|20,24]="chat" )[25,26] ;[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExportNamedDeclaration[0,27]
    declaration: VariableDeclaration[7,27] kind="const"
      declarations: VariableDeclarator[13,26]
        id: Identifier[13,14] name="w"
        init: CallExpression[17,26]
          callee: Identifier[17,18] name="f"
          arguments: Literal[19,25] value="chat" raw="\"chat\""
```

## prints {"mode":"beautify"}: code

```
export const w = f("chat");
```

## prints {"mode":"minify"}: code

```
export const w=f("chat");
```

## prints {"mode":"copy"}: code

```
export const w = f("chat");

```
