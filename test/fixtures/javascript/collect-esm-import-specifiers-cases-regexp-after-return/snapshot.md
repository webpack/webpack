## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[15,21] regexp[22,25|23,24]=/"/ ;[25,26] }[27,28] import[29,35] string[36,41|37,40]="./a" ;[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body[0]: FunctionDeclaration[0,28]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,28]
      body: ReturnStatement[15,26]
        argument: Literal[22,25] raw="/\"/"
  body[1]: ImportDeclaration[29,42]
    source: Literal[36,41] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
function f() {
  return /"/;
}
import "./a";
```

## prints {"mode":"minify"}: code

```
function f(){return/"/}import"./a";
```

## prints {"mode":"copy"}: code

```
function f() { return /"/; }
import "./a";
```
