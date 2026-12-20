## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] comment[8,79|10,77|8,10]/* comment[80,83|82,83|80,82]// ([85,86] ([86,87] name[87,93] [[93,94] string[94,97|95,96]="s" ][97,98] )[98,99] )[99,100] .[100,101] name[101,109] ([109,110] )[110,111] ;[111,112] name[113,120] .[120,121] name[121,124] ([124,125] name[125,126] .[126,127] name[127,130] ([130,131] )[131,132] )[132,133] ;[133,134] end=135
```

## parses: tree

```
Program[0,135] sourceType="module"
  body[0]: VariableDeclaration[0,112] kind="var"
    declarations: VariableDeclarator[4,111]
      id: Identifier[4,5] name="a"
      init: CallExpression[85,111]
        callee: MemberExpression[85,109]
          object: MemberExpression[87,98] computed
            object: Identifier[87,93] name="window"
            property: Literal[94,97] value="s" raw="'s'"
          property: Identifier[101,109] name="toString"
  body[1]: ExpressionStatement[113,134]
    expression: CallExpression[113,133]
      callee: MemberExpression[113,124]
        object: Identifier[113,120] name="console"
        property: Identifier[121,124] name="log"
      arguments: CallExpression[125,132]
        callee: MemberExpression[125,130]
          object: Identifier[125,126] name="a"
          property: Identifier[127,130] name="foo"
```

## prints {"mode":"beautify"}: code

```
var a = window["s"].toString();
console.log(a.foo());
```

## prints {"mode":"minify"}: code

```
var a=window["s"].toString();console.log(a.foo());
```

## prints {"mode":"copy"}: code

```
var a =
/**
 * bla bla bla
 * @type {string |
  * number
 * }
* bla bla bla
 */
//2
 ((window['s'])).toString();
console.log(a.foo());

```
