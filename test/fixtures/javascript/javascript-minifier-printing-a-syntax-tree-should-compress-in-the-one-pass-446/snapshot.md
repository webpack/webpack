## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] name[20,21] )[21,22] {[22,23] case[23,27] num[28,29] :[29,30] }[30,31] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: FunctionDeclaration[0,32]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,32]
      body: SwitchStatement[13,31]
        discriminant: Identifier[20,21] name="d"
        cases: SwitchCase[23,30]
          test: Literal[28,29] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (d) {
    case 1:
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(d){case 1:}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){d}
```

## prints {"mode":"copy"}: code

```
function f(){switch(d){case 1:}}
```
