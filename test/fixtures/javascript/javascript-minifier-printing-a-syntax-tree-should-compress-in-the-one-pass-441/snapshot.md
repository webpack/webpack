## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] for[13,16] ([16,17] ;[17,18] ;[18,19] )[19,20] {[20,21] switch[21,27] ([27,28] name[28,29] )[29,30] {[30,31] case[31,35] num[36,37] :[37,38] continue[38,46] }[46,47] }[47,48] }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,49]
      body: ForStatement[13,48]
        body: BlockStatement[20,48]
          body: SwitchStatement[21,47]
            discriminant: Identifier[28,29] name="d"
            cases: SwitchCase[31,46]
              test: Literal[36,37] value=1 raw="1"
              consequent: ContinueStatement[38,46]
```

## prints {"mode":"beautify"}: code

```
function f() {
  for (;;) {
    switch (d) {
      case 1:
        continue;
    }
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){for(;;){switch(d){case 1:continue}}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){for(;;)d}
```

## prints {"mode":"copy"}: code

```
function f(){for(;;){switch(d){case 1:continue}}}
```
