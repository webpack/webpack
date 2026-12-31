## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] name[20,21] )[21,22] {[22,23] case[23,27] num[28,29] :[29,30] return[30,36] name[37,38] }[38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,40]
      body: SwitchStatement[13,39]
        discriminant: Identifier[20,21] name="a"
        cases: SwitchCase[23,38]
          test: Literal[28,29] value=1 raw="1"
          consequent: ReturnStatement[30,38]
            argument: Identifier[37,38] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (a) {
    case 1:
      return b;
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(a){case 1:return b}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){if(a===1)return b}
```

## prints {"mode":"copy"}: code

```
function f(){switch(a){case 1:return b}}
```
