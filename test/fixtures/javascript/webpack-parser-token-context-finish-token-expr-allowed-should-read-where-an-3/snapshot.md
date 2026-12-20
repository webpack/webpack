## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[15,21] regexp[22,26|23,25]=/re/ ;[26,27] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: FunctionDeclaration[0,29]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,29]
      body: ReturnStatement[15,27]
        argument: Literal[22,26] raw="/re/"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return /re/;
}
```

## prints {"mode":"minify"}: code

```
function f(){return/re/}
```

## prints {"mode":"copy"}: code

```
function f() { return /re/; }
```
