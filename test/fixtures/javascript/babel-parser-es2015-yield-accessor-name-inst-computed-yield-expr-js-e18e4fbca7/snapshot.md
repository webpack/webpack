## tokenizes: tokens

```
var[0,3] name[4,12] ,[12,13] name[14,15] ,[15,16] name[17,21] ;[21,22] function[23,31] *[31,32] name[33,34] ([34,35] )[35,36] {[37,38] class[41,46] name[47,49] {[50,51] name[56,59] [[60,61] name[61,66] ][66,67] ([67,68] )[68,69] {[70,71] return[72,78] string[79,90|80,89]="get yield" ;[90,91] }[92,93] name[98,101] [[102,103] name[103,108] ][108,109] ([109,110] name[110,115] )[115,116] {[117,118] name[119,127] =[128,129] name[130,135] ;[135,136] }[137,138] }[141,142] name[146,147] =[148,149] name[150,152] ;[152,153] }[154,155] end=156
```

## parses: tree

```
Program[0,156] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="var"
    declarations[0]: VariableDeclarator[4,12]
      id: Identifier[4,12] name="yieldSet"
    declarations[1]: VariableDeclarator[14,15]
      id: Identifier[14,15] name="C"
    declarations[2]: VariableDeclarator[17,21]
      id: Identifier[17,21] name="iter"
  body[1]: FunctionDeclaration[23,155] generator
    id: Identifier[33,34] name="g"
    body: BlockStatement[37,155]
      body[0]: ClassDeclaration[41,142]
        id: Identifier[47,49] name="C_"
        body: ClassBody[50,142]
          body[0]: MethodDefinition[56,93] computed kind="get"
            key: YieldExpression[61,66]
            value: FunctionExpression[67,93]
              body: BlockStatement[70,93]
                body: ReturnStatement[72,91]
                  argument: Literal[79,90] value="get yield" raw="'get yield'"
          body[1]: MethodDefinition[98,138] computed kind="set"
            key: YieldExpression[103,108]
            value: FunctionExpression[109,138]
              params: Identifier[110,115] name="param"
              body: BlockStatement[117,138]
                body: ExpressionStatement[119,136]
                  expression: AssignmentExpression[119,135] operator="="
                    left: Identifier[119,127] name="yieldSet"
                    right: Identifier[130,135] name="param"
      body[1]: ExpressionStatement[146,153]
        expression: AssignmentExpression[146,152] operator="="
          left: Identifier[146,147] name="C"
          right: Identifier[150,152] name="C_"
```

## prints {"mode":"beautify"}: code

```
var yieldSet, C, iter;
function* g() {
  class C_ {
    get [yield]() {
      return "get yield";
    }
    set [yield](param) {
      yieldSet = param;
    }
  }

  C = C_;
}
```

## prints {"mode":"minify"}: code

```
var yieldSet,C,iter;function*g(){class C_{get[yield](){return"get yield"}set[yield](param){yieldSet=param}}C=C_}
```

## prints {"mode":"copy"}: code

```
var yieldSet, C, iter;
function* g() {
  class C_ {
    get [yield]() { return 'get yield'; }
    set [yield](param) { yieldSet = param; }
  }

  C = C_;
}

```
