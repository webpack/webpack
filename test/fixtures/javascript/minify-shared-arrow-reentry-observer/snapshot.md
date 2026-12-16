## tokenizes: tokens

```
var[0,3] name[4,11] =[11,12] false[12,17] ,[17,18] name[18,30] ;[30,31] function[31,39] name[40,41] ([41,42] )[42,43] {[43,44] if[44,46] ([46,47] !/~[47,48] name[48,55] )[55,56] {[56,57] name[57,64] =[64,65] true[65,69] ;[69,70] var[70,73] name[74,80] =[80,81] name[81,82] .[82,83] name[83,89] ;[89,90] name[90,102] =[102,103] name[103,109] ?[109,110] name[110,116] ([116,117] num[117,118] )[118,119] :[119,120] string[120,128|121,127]="hidden" }[128,129] }[129,130] end=131
```

## parses: tree

```
Program[0,131] sourceType="module"
  body[0]: VariableDeclaration[0,31] kind="var"
    declarations[0]: VariableDeclarator[4,17]
      id: Identifier[4,11] name="entered"
      init: Literal[12,17] value=false raw="false"
    declarations[1]: VariableDeclarator[18,30]
      id: Identifier[18,30] name="reentryValue"
  body[1]: FunctionDeclaration[31,130]
    id: Identifier[40,41] name="g"
    body: BlockStatement[43,130]
      body: IfStatement[44,129]
        test: UnaryExpression[47,55] prefix operator="!"
          argument: Identifier[48,55] name="entered"
        consequent: BlockStatement[56,129]
          body[0]: ExpressionStatement[57,70]
            expression: AssignmentExpression[57,69] operator="="
              left: Identifier[57,64] name="entered"
              right: Literal[65,69] value=true raw="true"
          body[1]: VariableDeclaration[70,90] kind="var"
            declarations: VariableDeclarator[74,89]
              id: Identifier[74,80] name="caller"
              init: MemberExpression[81,89]
                object: Identifier[81,82] name="g"
                property: Identifier[83,89] name="caller"
          body[2]: ExpressionStatement[90,128]
            expression: AssignmentExpression[90,128] operator="="
              left: Identifier[90,102] name="reentryValue"
              right: ConditionalExpression[103,128]
                test: Identifier[103,109] name="caller"
                consequent: CallExpression[110,119]
                  callee: Identifier[110,116] name="caller"
                  arguments: Literal[117,118] value=9 raw="9"
                alternate: Literal[120,128] value="hidden" raw="\"hidden\""
```

## prints {"mode":"beautify"}: code

```
var entered = false, reentryValue;
function g() {
  if (!entered) {
    entered = true;
    var caller = g.caller;
    reentryValue = caller ? caller(9) : "hidden";
  }
}
```

## prints {"mode":"minify"}: code

```
var entered=false,reentryValue;function g(){if(!entered){entered=true;var caller=g.caller;reentryValue=caller?caller(9):"hidden"}}
```

## prints {"mode":"copy"}: code

```
var entered=false,reentryValue;function g(){if(!entered){entered=true;var caller=g.caller;reentryValue=caller?caller(9):"hidden"}}

```
