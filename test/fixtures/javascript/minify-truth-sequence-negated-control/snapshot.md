## tokenizes: tokens

```
if[0,2] ([3,4] ([4,5] ([5,6] ([6,7] )[7,8] =>[9,11] name[12,19] .[19,20] name[20,23] ([23,24] string[24,32|25,31]="effect" )[32,33] )[33,34] ([34,35] )[35,36] ,[36,37] true[38,42] )[42,43] )[43,44] {[45,46] }[56,57] else[58,62] {[63,64] var[76,79] name[80,81] =[82,83] num[84,85] ;[85,86] for[98,101] ([102,103] var[103,106] name[107,108] ;[108,109] name[110,123] &&[124,126] true[127,131] ;[131,132] name[133,146] &&[147,149] true[150,154] )[154,155] var[156,159] name[160,161] ;[161,162] }[172,173] name[183,190] .[190,191] name[191,194] ([194,195] name[195,196] ,[196,197] name[198,199] )[199,200] ;[200,201] end=202
```

## parses: tree

```
Program[0,202] sourceType="module"
  body[0]: IfStatement[0,173]
    test: SequenceExpression[5,42]
      expressions[0]: CallExpression[5,36]
        callee: ArrowFunctionExpression[6,33] expression
          body: CallExpression[12,33]
            callee: MemberExpression[12,23]
              object: Identifier[12,19] name="console"
              property: Identifier[20,23] name="log"
            arguments: Literal[24,32] value="effect" raw="'effect'"
      expressions[1]: Literal[38,42] value=true raw="true"
    consequent: BlockStatement[45,57]
    alternate: BlockStatement[63,173]
      body[0]: VariableDeclaration[76,86] kind="var"
        declarations: VariableDeclarator[80,85]
          id: Identifier[80,81] name="c"
          init: Literal[84,85] value=1 raw="1"
      body[1]: ForStatement[98,162]
        init: VariableDeclaration[103,108] kind="var"
          declarations: VariableDeclarator[107,108]
            id: Identifier[107,108] name="c"
        test: LogicalExpression[110,131] operator="&&"
          left: Identifier[110,123] name="unknownGlobal"
          right: Literal[127,131] value=true raw="true"
        update: LogicalExpression[133,154] operator="&&"
          left: Identifier[133,146] name="unknownGlobal"
          right: Literal[150,154] value=true raw="true"
        body: VariableDeclaration[156,162] kind="var"
          declarations: VariableDeclarator[160,161]
            id: Identifier[160,161] name="d"
  body[1]: ExpressionStatement[183,201]
    expression: CallExpression[183,200]
      callee: MemberExpression[183,194]
        object: Identifier[183,190] name="console"
        property: Identifier[191,194] name="log"
      arguments[0]: Identifier[195,196] name="c"
      arguments[1]: Identifier[198,199] name="d"
```

## prints {"mode":"beautify"}: code

```
if ((() => console.log("effect"))(), true) {} else {
  var c = 1;
  for (var c; unknownGlobal && true; unknownGlobal && true) var d;
}
console.log(c, d);
```

## prints {"mode":"minify"}: code

```
if((()=>console.log("effect"))(),true){}else{var c=1;for(var c;unknownGlobal&&true;unknownGlobal&&true)var d}console.log(c,d);
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
if(console.log(`effect`),0)var c,c,d;console.log(c,d);
```

## prints {"mode":"copy"}: code

```
if (((() => console.log('effect'))(), true)) {
         } else {
           var c = 1;
           for (var c; unknownGlobal && true; unknownGlobal && true) var d;
         }
         console.log(c, d);

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
if(console.log("effect"),0)var c,c,d;console.log(c,d);
```
