## tokenizes: tokens

```
var[9,12] name[13,17] =[18,19] {[20,21] name[34,41] :[41,42] function[43,51] ([51,52] )[52,53] {[54,55] name[55,69] ([69,70] )[70,71] ;[71,72] }[72,73] }[82,83] var[92,95] name[96,100] =[101,102] {[103,104] name[117,124] :[124,125] function[126,134] ([134,135] )[135,136] {[137,138] name[138,153] ([153,154] )[154,155] ;[155,156] }[156,157] }[166,167] var[176,179] name[180,187] =[188,189] name[190,194] </>/<=/>=[195,197] name[198,202] ;[202,203] var[212,215] name[216,223] =[224,225] name[226,230] </>/<=/>=[231,232] name[234,238] ;[238,239] var[248,251] name[252,259] =[260,261] name[262,266] </>/<=/>=[267,269] name[270,274] ;[274,275] var[284,287] name[288,295] =[296,297] name[298,302] </>/<=/>=[303,304] name[306,310] ;[310,311] end=316
```

## parses: tree

```
Program[0,316] sourceType="module"
  body[0]: VariableDeclaration[9,83] kind="var"
    declarations: VariableDeclarator[13,83]
      id: Identifier[13,17] name="obj1"
      init: ObjectExpression[20,83]
        properties: Property[34,73] kind="init"
          key: Identifier[34,41] name="valueOf"
          value: FunctionExpression[43,73]
            body: BlockStatement[54,73]
              body: ExpressionStatement[55,72]
                expression: CallExpression[55,71]
                  callee: Identifier[55,69] name="triggeredFirst"
  body[1]: VariableDeclaration[92,167] kind="var"
    declarations: VariableDeclarator[96,167]
      id: Identifier[96,100] name="obj2"
      init: ObjectExpression[103,167]
        properties: Property[117,157] kind="init"
          key: Identifier[117,124] name="valueOf"
          value: FunctionExpression[126,157]
            body: BlockStatement[137,157]
              body: ExpressionStatement[138,156]
                expression: CallExpression[138,155]
                  callee: Identifier[138,153] name="triggeredSecond"
  body[2]: VariableDeclaration[176,203] kind="var"
    declarations: VariableDeclarator[180,202]
      id: Identifier[180,187] name="result1"
      init: BinaryExpression[190,202] operator="<="
        left: Identifier[190,194] name="obj1"
        right: Identifier[198,202] name="obj2"
  body[3]: VariableDeclaration[212,239] kind="var"
    declarations: VariableDeclarator[216,238]
      id: Identifier[216,223] name="result2"
      init: BinaryExpression[226,238] operator="<"
        left: Identifier[226,230] name="obj1"
        right: Identifier[234,238] name="obj2"
  body[4]: VariableDeclaration[248,275] kind="var"
    declarations: VariableDeclarator[252,274]
      id: Identifier[252,259] name="result3"
      init: BinaryExpression[262,274] operator=">="
        left: Identifier[262,266] name="obj1"
        right: Identifier[270,274] name="obj2"
  body[5]: VariableDeclaration[284,311] kind="var"
    declarations: VariableDeclarator[288,310]
      id: Identifier[288,295] name="result4"
      init: BinaryExpression[298,310] operator=">"
        left: Identifier[298,302] name="obj1"
        right: Identifier[306,310] name="obj2"
```

## prints {"mode":"beautify"}: code

```
var obj1 = {
  valueOf: function () {
    triggeredFirst();
  },
};
var obj2 = {
  valueOf: function () {
    triggeredSecond();
  },
};
var result1 = obj1 <= obj2;
var result2 = obj1 < obj2;
var result3 = obj1 >= obj2;
var result4 = obj1 > obj2;
```

## prints {"mode":"minify"}: code

```
var obj1={valueOf:function(){triggeredFirst()}};var obj2={valueOf:function(){triggeredSecond()}};var result1=obj1<=obj2;var result2=obj1<obj2;var result3=obj1>=obj2;var result4=obj1>obj2;
```

## prints {"compress":{"defaults":false,"comparisons":true,"unsafe_comps":false},"mangle":false,"mode":"minify","module":false,"sourceType":"script"}: code

```
var obj1={valueOf:function(){triggeredFirst()}};var obj2={valueOf:function(){triggeredSecond()}};var result1=obj1<=obj2;var result2=obj1<obj2;var result3=obj1>=obj2;var result4=obj1>obj2;
```

## prints {"mode":"copy"}: code

```

        var obj1 = {
            valueOf: function() {triggeredFirst();}
        }
        var obj2 = {
            valueOf: function() {triggeredSecond();}
        }
        var result1 = obj1 <= obj2;
        var result2 = obj1 <  obj2;
        var result3 = obj1 >= obj2;
        var result4 = obj1 >  obj2;
    
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false}: code

```
var obj1={valueOf:function(){triggeredFirst()}};var obj2={valueOf:function(){triggeredSecond()}};var result1=obj1<=obj2;var result2=obj1<obj2;var result3=obj1>=obj2;var result4=obj1>obj2;
```
