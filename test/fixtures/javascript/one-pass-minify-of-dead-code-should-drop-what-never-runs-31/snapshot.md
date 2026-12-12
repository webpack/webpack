## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] if[16,18] ([19,20] name[20,21] )[21,22] return[23,29] num[30,31] ;[31,32] return[33,39] num[40,41] }[42,43] function[44,52] name[53,54] ([54,55] name[55,56] )[56,57] {[58,59] if[60,62] ([63,64] name[64,65] )[65,66] throw[67,72] name[73,74] ;[74,75] throw[76,81] name[82,83] }[84,85] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body[0]: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="n"
    body: BlockStatement[14,43]
      body[0]: IfStatement[16,32]
        test: Identifier[20,21] name="n"
        consequent: ReturnStatement[23,32]
          argument: Literal[30,31] value=2 raw="2"
      body[1]: ReturnStatement[33,41]
        argument: Literal[40,41] value=2 raw="2"
  body[1]: FunctionDeclaration[44,85]
    id: Identifier[53,54] name="g"
    params: Identifier[55,56] name="n"
    body: BlockStatement[58,85]
      body[0]: IfStatement[60,75]
        test: Identifier[64,65] name="n"
        consequent: ThrowStatement[67,75]
          argument: Identifier[73,74] name="a"
      body[1]: ThrowStatement[76,83]
        argument: Identifier[82,83] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(n) {
  if (n) return 2;
  return 2;
}
function g(n) {
  if (n) throw a;
  throw a;
}
```

## prints {"mode":"minify"}: code

```
function f(n){if(n)return 2;return 2}function g(n){if(n)throw a;throw a}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(n){return 2}function g(n){throw a}
```

## prints {"mode":"copy"}: code

```
function f(n) { if (n) return 2; return 2 } function g(n) { if (n) throw a; throw a }

```
