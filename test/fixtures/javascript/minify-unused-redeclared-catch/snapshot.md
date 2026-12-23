## tokenizes: tokens

```
var[9,12] name[13,14] =[15,16] num[17,18] ;[18,19] function[28,36] name[37,38] ([38,39] )[39,40] {[41,42] name[55,56] ++/--[56,58] ;[58,59] try[72,75] {[76,77] name[94,101] ;[101,102] }[115,116] catch[117,122] ([123,124] name[124,125] )[125,126] {[127,128] var[145,148] name[149,150] =[151,152] num[153,154] +/-[155,156] name[157,158] ([158,159] )[159,160] ;[160,161] }[174,175] }[184,185] name[194,195] ([195,196] )[196,197] ;[197,198] name[207,214] .[214,215] name[215,218] ([218,219] name[219,220] )[220,221] ;[221,222] end=227
```

## parses: tree

```
Program[0,227] sourceType="module"
  body[0]: VariableDeclaration[9,19] kind="var"
    declarations: VariableDeclarator[13,18]
      id: Identifier[13,14] name="a"
      init: Literal[17,18] value=1 raw="1"
  body[1]: FunctionDeclaration[28,185]
    id: Identifier[37,38] name="f"
    body: BlockStatement[41,185]
      body[0]: ExpressionStatement[55,59]
        expression: UpdateExpression[55,58] operator="++"
          argument: Identifier[55,56] name="a"
      body[1]: TryStatement[72,175]
        block: BlockStatement[76,116]
          body: ExpressionStatement[94,102]
            expression: Identifier[94,101] name="console"
        handler: CatchClause[117,175]
          param: Identifier[124,125] name="a"
          body: BlockStatement[127,175]
            body: VariableDeclaration[145,161] kind="var"
              declarations: VariableDeclarator[149,160]
                id: Identifier[149,150] name="a"
                init: BinaryExpression[153,160] operator="+"
                  left: Literal[153,154] value=2 raw="2"
                  right: CallExpression[157,160]
                    callee: Identifier[157,158] name="x"
  body[2]: ExpressionStatement[194,198]
    expression: CallExpression[194,197]
      callee: Identifier[194,195] name="f"
  body[3]: ExpressionStatement[207,222]
    expression: CallExpression[207,221]
      callee: MemberExpression[207,218]
        object: Identifier[207,214] name="console"
        property: Identifier[215,218] name="log"
      arguments: Identifier[219,220] name="a"
```

## prints {"mode":"beautify"}: code

```
var a = 1;
function f() {
  a++;
  try {
    console;
  } catch (a) {
    var a = 2 + x();
  }
}
f();
console.log(a);
```

## prints {"mode":"minify"}: code

```
var a=1;function f(){a++;try{console}catch(a){var a=2+x()}}f();console.log(a);
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify"}: code

```
var a=1;function f(){try{console}catch{2+x()}}f(),console.log(a);
```

## prints {"mode":"copy"}: code

```

        var a = 1;
        function f() {
            a++;
            try {
                console;
            } catch (a) {
                var a = 2 + x();
            }
        }
        f();
        console.log(a);
    
```

## prints {"mode":"minify","compress":{"ecma":2018},"mangle":false,"ecma":2018}: code

```
var a=1;function f(){try{console}catch(a){2+x()}}f(),console.log(a);
```

## prints {"mode":"minify","compress":{"ecma":2020,"unused":false},"mangle":false,"ecma":2020}: code

```
var a=1;function f(){a++;try{console}catch(a){var a=2+x()}}f(),console.log(a);
```
