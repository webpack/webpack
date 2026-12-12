## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] return[19,25] num[26,27] }[27,28] return[28,34] num[35,36] }[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: FunctionDeclaration[0,37]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,37]
      body[0]: BlockStatement[13,28]
        body: IfStatement[14,27]
          test: Identifier[17,18] name="a"
          consequent: ReturnStatement[19,27]
            argument: Literal[26,27] value=1 raw="1"
      body[1]: ReturnStatement[28,36]
        argument: Literal[35,36] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f() {
  {
    if (a) return 1;
  }
  return 2;
}
```

## prints {"mode":"minify"}: code

```
function f(){{if(a)return 1}return 2}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return a?1:2}
```

## prints {"mode":"copy"}: code

```
function f(){{if(a)return 1}return 2}
```
