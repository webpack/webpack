## tokenizes: tokens

```
string[9,21|10,20]="use strict" ;[21,22] function[31,39] name[40,41] ([41,42] )[42,43] {[44,45] name[58,59] ([59,60] )[60,61] ;[61,62] name[75,76] =[77,78] num[79,81] ;[81,82] throw[95,100] new[101,104] name[105,110] ([110,111] string[111,116|112,115]="foo" )[116,117] ;[117,118] comment[131,185|133,185|131,133]// comment[198,255|200,255|198,200]// comment[268,315|270,315|268,270]// if[328,330] ([331,332] name[332,333] )[333,334] {[335,336] name[353,354] ([354,355] )[355,356] ;[356,357] var[374,377] name[378,379] ;[379,380] function[397,405] name[406,407] ([407,408] )[408,409] {[409,410] }[410,411] ;[411,412] comment[429,475|431,475|429,431]// ([492,493] function[493,501] ([501,502] )[502,503] {[503,504] var[525,528] name[529,530] ;[530,531] function[552,560] name[561,562] ([562,563] )[563,564] {[564,565] }[565,566] ;[566,567] }[584,585] )[585,586] ([586,587] )[587,588] ;[588,589] }[602,603] }[612,613] name[622,623] ([623,624] )[624,625] ;[625,626] end=631
```

## parses: tree

```
Program[0,631] sourceType="module"
  body[0]: ExpressionStatement[9,22] directive="use strict"
    expression: Literal[9,21] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[31,613]
    id: Identifier[40,41] name="f"
    body: BlockStatement[44,613]
      body[0]: ExpressionStatement[58,62]
        expression: CallExpression[58,61]
          callee: Identifier[58,59] name="g"
      body[1]: ExpressionStatement[75,82]
        expression: AssignmentExpression[75,81] operator="="
          left: Identifier[75,76] name="x"
          right: Literal[79,81] value=10 raw="10"
      body[2]: ThrowStatement[95,118]
        argument: NewExpression[101,117]
          callee: Identifier[105,110] name="Error"
          arguments: Literal[111,116] value="foo" raw="\"foo\""
      body[3]: IfStatement[328,603]
        test: Identifier[332,333] name="x"
        consequent: BlockStatement[335,603]
          body[0]: ExpressionStatement[353,357]
            expression: CallExpression[353,356]
              callee: Identifier[353,354] name="y"
          body[1]: VariableDeclaration[374,380] kind="var"
            declarations: VariableDeclarator[378,379]
              id: Identifier[378,379] name="x"
          body[2]: FunctionDeclaration[397,411]
            id: Identifier[406,407] name="g"
            body: BlockStatement[409,411]
          body[3]: EmptyStatement[411,412]
          body[4]: ExpressionStatement[492,589]
            expression: CallExpression[492,588]
              callee: FunctionExpression[493,585]
                body: BlockStatement[503,585]
                  body[0]: VariableDeclaration[525,531] kind="var"
                    declarations: VariableDeclarator[529,530]
                      id: Identifier[529,530] name="q"
                  body[1]: FunctionDeclaration[552,566]
                    id: Identifier[561,562] name="y"
                    body: BlockStatement[564,566]
                  body[2]: EmptyStatement[566,567]
  body[2]: ExpressionStatement[622,626]
    expression: CallExpression[622,625]
      callee: Identifier[622,623] name="f"
```

## prints {"mode":"beautify"}: code

```
"use strict";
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
"use strict";function f(){g();x=10;throw new Error("foo");if(x){y();var x;function g(){}(function(){var q;function y(){}})()}}f();
```

## prints {"compress":{"defaults":false,"dead_code":true},"mangle":false,"mode":"minify"}: code

```
"use strict";function f(){g();throw Error("foo")}f();
```

## prints {"mode":"copy"}: code

```

        "use strict";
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
