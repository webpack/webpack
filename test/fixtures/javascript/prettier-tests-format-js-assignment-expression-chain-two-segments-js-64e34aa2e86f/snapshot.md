## tokenizes: tokens

```
name[0,2] .[2,3] name[3,9] .[9,10] name[10,23] =[24,25] name[26,28] .[28,29] name[29,35] .[35,36] name[36,49] =[50,51] function[52,60] ([61,62] )[62,63] {[64,65] if[68,70] ([71,72] this[72,76] .[76,77] name[77,82] .[82,83] name[83,90] .[90,91] name[91,97] ==/!=/===/!==[98,101] num[102,103] )[103,104] {[105,106] return[111,117] ;[117,118] }[121,122] }[123,124] end=125
```

## parses: tree

```
Program[0,125] sourceType="module"
  body: ExpressionStatement[0,124]
    expression: AssignmentExpression[0,124] operator="="
      left: MemberExpression[0,23]
        object: MemberExpression[0,9]
          object: Identifier[0,2] name="tt"
          property: Identifier[3,9] name="parenR"
        property: Identifier[10,23] name="updateContext"
      right: AssignmentExpression[26,124] operator="="
        left: MemberExpression[26,49]
          object: MemberExpression[26,35]
            object: Identifier[26,28] name="tt"
            property: Identifier[29,35] name="braceR"
          property: Identifier[36,49] name="updateContext"
        right: FunctionExpression[52,124]
          body: BlockStatement[64,124]
            body: IfStatement[68,122]
              test: BinaryExpression[72,103] operator="==="
                left: MemberExpression[72,97]
                  object: MemberExpression[72,90]
                    object: MemberExpression[72,82]
                      object: ThisExpression[72,76]
                      property: Identifier[77,82] name="state"
                    property: Identifier[83,90] name="context"
                  property: Identifier[91,97] name="length"
                right: Literal[102,103] value=1 raw="1"
              consequent: BlockStatement[105,122]
                body: ReturnStatement[111,118]
```

## prints {"mode":"beautify"}: code

```
tt.parenR.updateContext =
  tt.braceR.updateContext =
    function() {
      if (this.state.context.length === 1) {
        return;
      }
    };
```

## prints {"mode":"minify"}: code

```
tt.parenR.updateContext=tt.braceR.updateContext=function(){if(this.state.context.length===1){return}};
```

## prints {"mode":"copy"}: code

```
tt.parenR.updateContext = tt.braceR.updateContext = function () {
  if (this.state.context.length === 1) {
    return;
  }
}

```
