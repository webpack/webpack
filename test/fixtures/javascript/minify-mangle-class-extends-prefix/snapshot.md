## tokenizes: tokens

```
var[9,12] name[13,14] =[15,16] class[17,22] name[23,24] {[25,26] name[39,45] name[46,50] =[51,52] string[53,56|54,55]="X" name[69,75] name[76,77] =[78,79] class[80,85] name[86,87] extends[88,95] name[96,97] {[98,99] }[100,101] }[110,111] end=116
```

## parses: tree

```
Program[0,116] sourceType="module"
  body: VariableDeclaration[9,111] kind="var"
    declarations: VariableDeclarator[13,111]
      id: Identifier[13,14] name="X"
      init: ClassExpression[17,111]
        id: Identifier[23,24] name="X"
        body: ClassBody[25,111]
          body[0]: PropertyDefinition[39,56] static
            key: Identifier[46,50] name="prop"
            value: Literal[53,56] value="X" raw="\"X\""
          body[1]: PropertyDefinition[69,101] static
            key: Identifier[76,77] name="Y"
            value: ClassExpression[80,101]
              id: Identifier[86,87] name="Y"
              superClass: Identifier[96,97] name="X"
              body: ClassBody[98,101]
```

## prints {"mode":"beautify"}: code

```
var X = class X {
  static prop="X";
  static Y=class Y extends X {};
};
```

## prints {"mode":"minify"}: code

```
var X=class X{static prop="X";static Y=class Y extends X{}};
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
var X=class e{static prop=`X`;static Y=class extends e{}};
```

## prints {"mode":"copy"}: code

```

        var X = class X {
            static prop = "X"
            static Y = class Y extends X { }
        }
    
```
