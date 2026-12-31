## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,14] )[14,15] {[16,17] switch[22,28] ([29,30] name[30,31] )[31,32] {[33,34] case[43,47] num[48,49] :[49,50] break[63,68] ;[68,69] case[78,82] num[83,84] :[84,85] break[98,103] ;[103,104] comment[113,125|115,125|113,115]// }[130,131] }[132,133] end=134
```

## parses: tree

```
Program[0,134] sourceType="module"
  body: FunctionDeclaration[0,133]
    id: Identifier[9,12] name="bar"
    params: Identifier[13,14] name="a"
    body: BlockStatement[16,133]
      body: SwitchStatement[22,131]
        discriminant: Identifier[30,31] name="a"
        cases[0]: SwitchCase[43,69]
          test: Literal[48,49] value=2 raw="2"
          consequent: BreakStatement[63,69]
        cases[1]: SwitchCase[78,104]
          test: Literal[83,84] value=1 raw="1"
          consequent: BreakStatement[98,104]
```

## prints {"mode":"beautify"}: code

```
function bar(a) {
  switch (a) {
    case 2:
      break;
    case 1:
      break;
  }
}
```

## prints {"mode":"minify"}: code

```
function bar(a){switch(a){case 2:break;case 1:break}}
```

## prints {"mode":"copy"}: code

```
function bar(a) {
    switch (a) {
        case 2:
            break;
        case 1:
            break;
        //no default
    }
}

```
