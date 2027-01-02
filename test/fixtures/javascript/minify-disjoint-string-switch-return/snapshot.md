## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] )[12,13] {[14,15] var[20,23] name[24,32] =[33,34] name[35,45] ([45,46] )[46,47] ,[47,48] name[49,50] =[51,52] name[53,55] +/-[56,57] name[58,60] ;[60,61] var[66,69] name[70,71] =[72,73] name[74,75] /[76,77] num[78,79] ,[79,80] name[81,82] =[83,84] string[85,90|86,89]="Bar" +/-[91,92] name[93,94] ;[94,95] switch[100,106] ([107,108] name[108,109] )[109,110] {[111,112] case[113,117] num[118,119] :[119,120] return[121,127] name[128,130] ;[130,131] }[132,133] }[134,135] function[136,144] name[145,147] ([147,148] )[148,149] {[150,151] var[156,159] name[161,162] =[163,164] name[165,167] +/-[168,169] name[170,172] ,[172,173] name[174,182] =[183,184] name[185,195] ([195,196] )[196,197] ;[197,198] var[203,206] name[207,208] =[209,210] name[211,212] /[213,214] num[215,216] var[221,224] name[225,226] =[227,228] string[229,234|230,233]="Bar" +/-[235,236] name[237,238] ;[238,239] switch[244,250] ([251,252] name[252,253] )[253,254] {[255,256] case[257,261] num[262,263] :[263,264] return[265,271] name[272,274] ;[274,275] }[276,277] }[278,279] function[280,288] name[289,291] ([291,292] name[292,293] )[293,294] {[295,296] switch[301,307] ([307,308] name[308,309] )[309,310] {[311,312] case[313,317] num[318,319] :[319,320] var[321,324] name[325,326] =[327,328] num[329,330] +/-[331,332] name[333,334] ;[334,335] return[336,342] name[343,344] ;[344,345] }[346,347] }[348,349] end=350
```

## parses: tree

```
Program[0,350] sourceType="module"
  body[0]: FunctionDeclaration[0,135]
    id: Identifier[9,11] name="f1"
    body: BlockStatement[14,135]
      body[0]: VariableDeclaration[20,61] kind="var"
        declarations[0]: VariableDeclarator[24,47]
          id: Identifier[24,32] name="not_used"
          init: CallExpression[35,47]
            callee: Identifier[35,45] name="sideeffect"
        declarations[1]: VariableDeclarator[49,60]
          id: Identifier[49,50] name="x"
          init: BinaryExpression[53,60] operator="+"
            left: Identifier[53,55] name="g1"
            right: Identifier[58,60] name="g2"
      body[1]: VariableDeclaration[66,95] kind="var"
        declarations[0]: VariableDeclarator[70,79]
          id: Identifier[70,71] name="y"
          init: BinaryExpression[74,79] operator="/"
            left: Identifier[74,75] name="x"
            right: Literal[78,79] value=4 raw="4"
        declarations[1]: VariableDeclarator[81,94]
          id: Identifier[81,82] name="z"
          init: BinaryExpression[85,94] operator="+"
            left: Literal[85,90] value="Bar" raw="'Bar'"
            right: Identifier[93,94] name="y"
      body[2]: SwitchStatement[100,133]
        discriminant: Identifier[108,109] name="z"
        cases: SwitchCase[113,131]
          test: Literal[118,119] value=0 raw="0"
          consequent: ReturnStatement[121,131]
            argument: Identifier[128,130] name="g9"
  body[1]: FunctionDeclaration[136,279]
    id: Identifier[145,147] name="f2"
    body: BlockStatement[150,279]
      body[0]: VariableDeclaration[156,198] kind="var"
        declarations[0]: VariableDeclarator[161,172]
          id: Identifier[161,162] name="x"
          init: BinaryExpression[165,172] operator="+"
            left: Identifier[165,167] name="g1"
            right: Identifier[170,172] name="g2"
        declarations[1]: VariableDeclarator[174,197]
          id: Identifier[174,182] name="not_used"
          init: CallExpression[185,197]
            callee: Identifier[185,195] name="sideeffect"
      body[1]: VariableDeclaration[203,216] kind="var"
        declarations: VariableDeclarator[207,216]
          id: Identifier[207,208] name="y"
          init: BinaryExpression[211,216] operator="/"
            left: Identifier[211,212] name="x"
            right: Literal[215,216] value=4 raw="4"
      body[2]: VariableDeclaration[221,239] kind="var"
        declarations: VariableDeclarator[225,238]
          id: Identifier[225,226] name="z"
          init: BinaryExpression[229,238] operator="+"
            left: Literal[229,234] value="Bar" raw="'Bar'"
            right: Identifier[237,238] name="y"
      body[3]: SwitchStatement[244,277]
        discriminant: Identifier[252,253] name="z"
        cases: SwitchCase[257,275]
          test: Literal[262,263] value=0 raw="0"
          consequent: ReturnStatement[265,275]
            argument: Identifier[272,274] name="g9"
  body[2]: FunctionDeclaration[280,349]
    id: Identifier[289,291] name="f3"
    params: Identifier[292,293] name="x"
    body: BlockStatement[295,349]
      body: SwitchStatement[301,347]
        discriminant: Identifier[308,309] name="x"
        cases: SwitchCase[313,345]
          test: Literal[318,319] value=1 raw="1"
          consequent[0]: VariableDeclaration[321,335] kind="var"
            declarations: VariableDeclarator[325,334]
              id: Identifier[325,326] name="a"
              init: BinaryExpression[329,334] operator="-"
                left: Literal[329,330] value=3 raw="3"
                right: Identifier[333,334] name="x"
          consequent[1]: ReturnStatement[336,345]
            argument: Identifier[343,344] name="a"
```

## prints {"mode":"beautify"}: code

```
function f1() {
  var not_used = sideeffect(), x = g1 + g2;
  var y = x / 4, z = "Bar" + y;
  switch (z) {
    case 0:
      return g9;
  }
}
function f2() {
  var x = g1 + g2, not_used = sideeffect();
  var y = x / 4;
  var z = "Bar" + y;
  switch (z) {
    case 0:
      return g9;
  }
}
function f3(x) {
  switch (x) {
    case 1:
      var a = 3 - x;
      return a;
  }
}
```

## prints {"mode":"minify"}: code

```
function f1(){var not_used=sideeffect(),x=g1+g2;var y=x/4,z="Bar"+y;switch(z){case 0:return g9}}function f2(){var x=g1+g2,not_used=sideeffect();var y=x/4;var z="Bar"+y;switch(z){case 0:return g9}}function f3(x){switch(x){case 1:var a=3-x;return a}}
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020}: code

```
function f1(){if(sideeffect(),`Bar`+(g1+g2)/4===0)return g9}function f2(){var r=g1+g2;if(sideeffect(),`Bar`+r/4===0)return g9}function f3(r){if(r===1)return 3-r}
```

## prints {"mode":"copy"}: code

```
function f1() {
    var not_used = sideeffect(), x = g1 + g2;
    var y = x / 4, z = 'Bar' + y;
    switch (z) { case 0: return g9; }
}
function f2() {
    var  x = g1 + g2, not_used = sideeffect();
    var y = x / 4
    var z = 'Bar' + y;
    switch (z) { case 0: return g9; }
}
function f3(x) {
    switch(x) { case 1: var a = 3 - x; return a; }
}

```

## prints {"mode":"minify","compress":false,"mangle":false}: code

```
function f1(){var not_used=sideeffect(),x=g1+g2;var y=x/4,z="Bar"+y;switch(z){case 0:return g9}}function f2(){var x=g1+g2,not_used=sideeffect();var y=x/4;var z="Bar"+y;switch(z){case 0:return g9}}function f3(x){switch(x){case 1:var a=3-x;return a}}
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false}: code

```
function f1(){sideeffect();if("Bar"+(g1+g2)/4===0)return g9}function f2(){var x=g1+g2;sideeffect();if("Bar"+x/4===0)return g9}function f3(x){if(x===1)return 3-x}
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":false}: code

```
function f1(){sideeffect();switch("Bar"+(g1+g2)/4){case 0:return g9}}function f2(){var x=g1+g2;sideeffect();switch("Bar"+x/4){case 0:return g9}}function f3(x){switch(x){case 1:return 3-x}}
```

## prints {"mode":"minify","compress":{"deadCode":false},"mangle":false}: code

```
function f1(){sideeffect();switch("Bar"+(g1+g2)/4){case 0:return g9}}function f2(){var x=g1+g2;sideeffect();switch("Bar"+x/4){case 0:return g9}}function f3(x){switch(x){case 1:return 3-x}}
```

## prints {"mode":"minify","compress":{"switches":false},"mangle":false}: code

```
function f1(){if(sideeffect(),"Bar"+(g1+g2)/4===0)return g9}function f2(){var x=g1+g2;if(sideeffect(),"Bar"+x/4===0)return g9}function f3(x){if(x===1)return 3-x}
```
