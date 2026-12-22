## tokenizes: tokens

```
class[0,5] name[6,13] {[14,15] name[18,25] ([25,26] name[26,30] )[30,31] {[32,33] if[38,40] ([41,42] name[42,46] ==/!=/===/!==[47,50] string[51,58|52,57]="alpha" )[58,59] {[60,61] const[68,73] name[74,78] =[79,80] string[81,84|82,83]="A" ;[84,85] return[92,98] name[99,103] ;[103,104] }[109,110] if[115,117] ([118,119] name[119,123] ==/!=/===/!==[124,127] string[128,134|129,133]="beta" )[134,135] {[136,137] const[144,149] name[150,154] =[155,156] string[157,160|158,159]="B" ;[160,161] return[168,174] name[175,179] ;[179,180] }[185,186] return[191,197] string[198,201|199,200]="X" ;[201,202] }[205,206] }[207,208] const[210,215] name[216,217] =[218,219] new[220,223] name[224,231] ([231,232] )[232,233] ;[233,234] name[235,242] .[242,243] name[243,246] ([246,247] name[247,248] .[248,249] name[249,256] ([256,257] string[257,264|258,263]="alpha" )[264,265] )[265,266] ;[266,267] name[268,275] .[275,276] name[276,279] ([279,280] name[280,281] .[281,282] name[282,289] ([289,290] string[290,296|291,295]="beta" )[296,297] )[297,298] ;[298,299] name[300,307] .[307,308] name[308,311] ([311,312] name[312,313] .[313,314] name[314,321] ([321,322] string[322,329|323,328]="gamma" )[329,330] )[330,331] ;[331,332] end=333
```

## parses: tree

```
Program[0,333] sourceType="module"
  body[0]: ClassDeclaration[0,208]
    id: Identifier[6,13] name="Handler"
    body: ClassBody[14,208]
      body: MethodDefinition[18,206] kind="method"
        key: Identifier[18,25] name="process"
        value: FunctionExpression[25,206]
          params: Identifier[26,30] name="type"
          body: BlockStatement[32,206]
            body[0]: IfStatement[38,110]
              test: BinaryExpression[42,58] operator="==="
                left: Identifier[42,46] name="type"
                right: Literal[51,58] value="alpha" raw="'alpha'"
              consequent: BlockStatement[60,110]
                body[0]: VariableDeclaration[68,85] kind="const"
                  declarations: VariableDeclarator[74,84]
                    id: Identifier[74,78] name="code"
                    init: Literal[81,84] value="A" raw="'A'"
                body[1]: ReturnStatement[92,104]
                  argument: Identifier[99,103] name="code"
            body[1]: IfStatement[115,186]
              test: BinaryExpression[119,134] operator="==="
                left: Identifier[119,123] name="type"
                right: Literal[128,134] value="beta" raw="'beta'"
              consequent: BlockStatement[136,186]
                body[0]: VariableDeclaration[144,161] kind="const"
                  declarations: VariableDeclarator[150,160]
                    id: Identifier[150,154] name="code"
                    init: Literal[157,160] value="B" raw="'B'"
                body[1]: ReturnStatement[168,180]
                  argument: Identifier[175,179] name="code"
            body[2]: ReturnStatement[191,202]
              argument: Literal[198,201] value="X" raw="'X'"
  body[1]: VariableDeclaration[210,234] kind="const"
    declarations: VariableDeclarator[216,233]
      id: Identifier[216,217] name="h"
      init: NewExpression[220,233]
        callee: Identifier[224,231] name="Handler"
  body[2]: ExpressionStatement[235,267]
    expression: CallExpression[235,266]
      callee: MemberExpression[235,246]
        object: Identifier[235,242] name="console"
        property: Identifier[243,246] name="log"
      arguments: CallExpression[247,265]
        callee: MemberExpression[247,256]
          object: Identifier[247,248] name="h"
          property: Identifier[249,256] name="process"
        arguments: Literal[257,264] value="alpha" raw="'alpha'"
  body[3]: ExpressionStatement[268,299]
    expression: CallExpression[268,298]
      callee: MemberExpression[268,279]
        object: Identifier[268,275] name="console"
        property: Identifier[276,279] name="log"
      arguments: CallExpression[280,297]
        callee: MemberExpression[280,289]
          object: Identifier[280,281] name="h"
          property: Identifier[282,289] name="process"
        arguments: Literal[290,296] value="beta" raw="'beta'"
  body[4]: ExpressionStatement[300,332]
    expression: CallExpression[300,331]
      callee: MemberExpression[300,311]
        object: Identifier[300,307] name="console"
        property: Identifier[308,311] name="log"
      arguments: CallExpression[312,330]
        callee: MemberExpression[312,321]
          object: Identifier[312,313] name="h"
          property: Identifier[314,321] name="process"
        arguments: Literal[322,329] value="gamma" raw="'gamma'"
```

## prints {"mode":"beautify"}: code

```
class Handler {
  process(type) {
    if (type === "alpha") {
      const code = "A";
      return code;
    }
    if (type === "beta") {
      const code = "B";
      return code;
    }
    return "X";
  }
}

const h = new Handler();
console.log(h.process("alpha"));
console.log(h.process("beta"));
console.log(h.process("gamma"));
```

## prints {"mode":"minify"}: code

```
class Handler{process(type){if(type==="alpha"){const code="A";return code}if(type==="beta"){const code="B";return code}return"X"}}const h=new Handler;console.log(h.process("alpha"));console.log(h.process("beta"));console.log(h.process("gamma"));
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
class Handler{process(o){return o===`alpha`?`A`:o===`beta`?`B`:`X`}}const h=new Handler;console.log(h.process(`alpha`));console.log(h.process(`beta`));console.log(h.process(`gamma`));
```

## prints {"mode":"copy"}: code

```
class Handler {
  process(type) {
    if (type === 'alpha') {
      const code = 'A';
      return code;
    }
    if (type === 'beta') {
      const code = 'B';
      return code;
    }
    return 'X';
  }
}

const h = new Handler();
console.log(h.process('alpha'));
console.log(h.process('beta'));
console.log(h.process('gamma'));

```
