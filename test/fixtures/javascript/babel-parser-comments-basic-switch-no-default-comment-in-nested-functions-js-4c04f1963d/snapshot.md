## tokenizes: tokens

```
name[0,6] .[6,7] name[7,14] =[15,16] function[17,25] ([25,26] name[26,33] )[33,34] {[35,36] function[42,50] name[51,61] ([61,62] name[62,66] )[66,67] {[68,69] switch[78,84] ([85,86] name[86,90] .[90,91] name[91,95] )[95,96] {[97,98] case[111,115] string[116,136|117,135]="SequenceExpression" :[136,137] return[154,160] name[161,171] ([171,172] name[172,176] .[176,177] name[177,188] [[188,189] name[189,193] .[193,194] name[194,205] .[205,206] name[206,212] +/-[213,214] num[215,216] ][216,217] )[217,218] ;[218,219] comment[232,245|234,245|232,234]// }[254,255] return[273,279] false[280,285] ;[285,286] }[291,292] }[294,295] ;[295,296] end=297
```

## parses: tree

```
Program[0,297] sourceType="module"
  body: ExpressionStatement[0,296]
    expression: AssignmentExpression[0,295] operator="="
      left: MemberExpression[0,14]
        object: Identifier[0,6] name="module"
        property: Identifier[7,14] name="exports"
      right: FunctionExpression[17,295]
        params: Identifier[26,33] name="context"
        body: BlockStatement[35,295]
          body: FunctionDeclaration[42,292]
            id: Identifier[51,61] name="isConstant"
            params: Identifier[62,66] name="node"
            body: BlockStatement[68,292]
              body[0]: SwitchStatement[78,255]
                discriminant: MemberExpression[86,95]
                  object: Identifier[86,90] name="node"
                  property: Identifier[91,95] name="type"
                cases: SwitchCase[111,219]
                  test: Literal[116,136] value="SequenceExpression" raw="\"SequenceExpression\""
                  consequent: ReturnStatement[154,219]
                    argument: CallExpression[161,218]
                      callee: Identifier[161,171] name="isConstant"
                      arguments: MemberExpression[172,217] computed
                        object: MemberExpression[172,188]
                          object: Identifier[172,176] name="node"
                          property: Identifier[177,188] name="expressions"
                        property: BinaryExpression[189,216] operator="-"
                          left: MemberExpression[189,212]
                            object: MemberExpression[189,205]
                              object: Identifier[189,193] name="node"
                              property: Identifier[194,205] name="expressions"
                            property: Identifier[206,212] name="length"
                          right: Literal[215,216] value=1 raw="1"
              body[1]: ReturnStatement[273,286]
                argument: Literal[280,285] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
module.exports =
  function(context) {
    function isConstant(node) {
      switch (node.type) {
        case "SequenceExpression":
        return isConstant(node.expressions[node.expressions.length - 1]);
      }
      return false;
    }
  };
```

## prints {"mode":"minify"}: code

```
module.exports=function(context){function isConstant(node){switch(node.type){case"SequenceExpression":return isConstant(node.expressions[node.expressions.length-1])}return false}};
```

## prints {"mode":"copy"}: code

```
module.exports = function(context) {

    function isConstant(node) {
        switch (node.type) {
            case "SequenceExpression":
                return isConstant(node.expressions[node.expressions.length - 1]);
            // no default
        }
        
        return false;
    }

};

```
