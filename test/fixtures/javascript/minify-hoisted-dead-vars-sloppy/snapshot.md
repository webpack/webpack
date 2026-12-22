## tokenizes: tokens

```
function[9,17] name[18,19] ([19,20] )[20,21] {[22,23] name[36,37] ([37,38] )[38,39] ;[39,40] name[53,54] =[55,56] num[57,59] ;[59,60] throw[73,78] new[79,82] name[83,88] ([88,89] string[89,94|90,93]="foo" )[94,95] ;[95,96] comment[109,163|111,163|109,111]// comment[176,233|178,233|176,178]// comment[246,293|248,293|246,248]// if[306,308] ([309,310] name[310,311] )[311,312] {[313,314] name[331,332] ([332,333] )[333,334] ;[334,335] var[352,355] name[356,357] ;[357,358] function[375,383] name[384,385] ([385,386] )[386,387] {[387,388] }[388,389] ;[389,390] comment[407,453|409,453|407,409]// ([470,471] function[471,479] ([479,480] )[480,481] {[481,482] var[503,506] name[507,508] ;[508,509] function[530,538] name[539,540] ([540,541] )[541,542] {[542,543] }[543,544] ;[544,545] }[562,563] )[563,564] ([564,565] )[565,566] ;[566,567] }[580,581] }[590,591] name[600,601] ([601,602] )[602,603] ;[603,604] end=609
```

## parses: tree

```
Program[0,609] sourceType="module"
  body[0]: FunctionDeclaration[9,591]
    id: Identifier[18,19] name="f"
    body: BlockStatement[22,591]
      body[0]: ExpressionStatement[36,40]
        expression: CallExpression[36,39]
          callee: Identifier[36,37] name="g"
      body[1]: ExpressionStatement[53,60]
        expression: AssignmentExpression[53,59] operator="="
          left: Identifier[53,54] name="x"
          right: Literal[57,59] value=10 raw="10"
      body[2]: ThrowStatement[73,96]
        argument: NewExpression[79,95]
          callee: Identifier[83,88] name="Error"
          arguments: Literal[89,94] value="foo" raw="\"foo\""
      body[3]: IfStatement[306,581]
        test: Identifier[310,311] name="x"
        consequent: BlockStatement[313,581]
          body[0]: ExpressionStatement[331,335]
            expression: CallExpression[331,334]
              callee: Identifier[331,332] name="y"
          body[1]: VariableDeclaration[352,358] kind="var"
            declarations: VariableDeclarator[356,357]
              id: Identifier[356,357] name="x"
          body[2]: FunctionDeclaration[375,389]
            id: Identifier[384,385] name="g"
            body: BlockStatement[387,389]
          body[3]: EmptyStatement[389,390]
          body[4]: ExpressionStatement[470,567]
            expression: CallExpression[470,566]
              callee: FunctionExpression[471,563]
                body: BlockStatement[481,563]
                  body[0]: VariableDeclaration[503,509] kind="var"
                    declarations: VariableDeclarator[507,508]
                      id: Identifier[507,508] name="q"
                  body[1]: FunctionDeclaration[530,544]
                    id: Identifier[539,540] name="y"
                    body: BlockStatement[542,544]
                  body[2]: EmptyStatement[544,545]
  body[1]: ExpressionStatement[600,604]
    expression: CallExpression[600,603]
      callee: Identifier[600,601] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  g();
  x = 10;
  throw new Error("foo");
  if (x) {
    y();
    var x;
    function g() {}
    (
      function () {
        var q;
        function y() {}
      }
    )();
  }
}
f();
```

## prints {"mode":"minify"}: code

```
function f(){g();x=10;throw new Error("foo");if(x){y();var x;function g(){}(function(){var q;function y(){}})()}}f();
```

## prints {"compress":{"defaults":false,"dead_code":true},"mangle":false,"mode":"minify"}: code

```
function f(){g();throw Error("foo");var g}f();
```

## prints {"mode":"copy"}: code

```

        function f() {
            g();
            x = 10;
            throw new Error("foo");
            // completely discarding the `if` would introduce some
            // bugs.  UglifyJS v1 doesn't deal with this issue; in v2
            // we copy any declarations to the upper scope.
            if (x) {
                y();
                var x;
                function g(){};
                // but nested declarations should not be kept.
                (function(){
                    var q;
                    function y(){};
                })();
            }
        }
        f();
    
```
