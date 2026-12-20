## tokenizes: tokens

```
export[0,6] const[7,12] name[13,49] =[50,51] name[54,58] .[58,59] name[59,65] ([65,66] string[66,86|67,85]="That's all we know" )[86,87] ;[87,88] export[90,96] const[97,102] name[103,139] =[140,141] name[144,148] .[148,149] name[149,155] ([155,156] string[156,177|157,176]="That's all we know" )[177,178] ;[178,179] export[181,187] const[188,193] name[194,230] =[231,232] name[235,239] .[239,240] name[240,246] ([246,247] string[247,268|248,267]="That's all we know" )[268,269] ;[269,270] end=271
```

## parses: tree

```
Program[0,271] sourceType="module"
  body[0]: ExportNamedDeclaration[0,88]
    declaration: VariableDeclaration[7,88] kind="const"
      declarations: VariableDeclarator[13,87]
        id: Identifier[13,49] name="MSG_GENERIC_OPERATION_FAILURE_BODY_1"
        init: CallExpression[54,87]
          callee: MemberExpression[54,65]
            object: Identifier[54,58] name="goog"
            property: Identifier[59,65] name="getMsg"
          arguments: Literal[66,86] value="That's all we know" raw="\"That's all we know\""
  body[1]: ExportNamedDeclaration[90,179]
    declaration: VariableDeclaration[97,179] kind="const"
      declarations: VariableDeclarator[103,178]
        id: Identifier[103,139] name="MSG_GENERIC_OPERATION_FAILURE_BODY_2"
        init: CallExpression[144,178]
          callee: MemberExpression[144,155]
            object: Identifier[144,148] name="goog"
            property: Identifier[149,155] name="getMsg"
          arguments: Literal[156,177] value="That's all we know" raw="'That\\'s all we know'"
  body[2]: ExportNamedDeclaration[181,270]
    declaration: VariableDeclaration[188,270] kind="const"
      declarations: VariableDeclarator[194,269]
        id: Identifier[194,230] name="MSG_GENERIC_OPERATION_FAILURE_BODY_3"
        init: CallExpression[235,269]
          callee: MemberExpression[235,246]
            object: Identifier[235,239] name="goog"
            property: Identifier[240,246] name="getMsg"
          arguments: Literal[247,268] value="That's all we know" raw="\"That\\'s all we know\""
```

## prints {"mode":"beautify"}: code

```
export const MSG_GENERIC_OPERATION_FAILURE_BODY_1 =
  goog.getMsg("That's all we know");

export const MSG_GENERIC_OPERATION_FAILURE_BODY_2 =
  goog.getMsg("That's all we know");

export const MSG_GENERIC_OPERATION_FAILURE_BODY_3 =
  goog.getMsg("That's all we know");
```

## prints {"mode":"minify"}: code

```
export const MSG_GENERIC_OPERATION_FAILURE_BODY_1=goog.getMsg("That's all we know");export const MSG_GENERIC_OPERATION_FAILURE_BODY_2=goog.getMsg("That's all we know");export const MSG_GENERIC_OPERATION_FAILURE_BODY_3=goog.getMsg("That's all we know");
```

## prints {"mode":"copy"}: code

```
export const MSG_GENERIC_OPERATION_FAILURE_BODY_1 =
  goog.getMsg("That's all we know");

export const MSG_GENERIC_OPERATION_FAILURE_BODY_2 =
  goog.getMsg('That\'s all we know');

export const MSG_GENERIC_OPERATION_FAILURE_BODY_3 =
  goog.getMsg("That\'s all we know");

```
