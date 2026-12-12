## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[15,21] regexp[22,26|23,25]=/re/ ;[26,27] return[28,34] regexp[35,39|36,38]=/re/ ;[39,40] return[41,47] {[48,49] }[49,50] /[51,52] num[53,54] ;[54,55] return[56,62] {[63,64] }[64,65] regexp[66,70|67,69]=/re/ }[71,72] end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body: FunctionDeclaration[0,72]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,72]
      body[0]: ReturnStatement[15,27]
        argument: Literal[22,26] raw="/re/"
      body[1]: ReturnStatement[28,34]
      body[2]: ExpressionStatement[35,40]
        expression: Literal[35,39] raw="/re/"
      body[3]: ReturnStatement[41,55]
        argument: BinaryExpression[48,54] operator="/"
          left: ObjectExpression[48,50]
          right: Literal[53,54] value=2 raw="2"
      body[4]: ReturnStatement[56,62]
      body[5]: BlockStatement[63,65]
      body[6]: ExpressionStatement[66,70]
        expression: Literal[66,70] raw="/re/"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return /re/;
  return;
  /re/;
  return {} / 2;
  return;
  {}
  /re/;
}
```

## prints {"mode":"minify"}: code

```
function f(){return/re/;return;/re/;return{}/2;return;{}/re/}
```

## prints {"mode":"copy"}: code

```
function f() { return /re/; return
/re/; return {} / 2; return
{} /re/ }
```
