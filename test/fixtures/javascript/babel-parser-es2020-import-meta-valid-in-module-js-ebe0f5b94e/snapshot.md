## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] import[10,16] .[16,17] name[17,21] ;[21,22] const[23,28] name[29,32] =[33,34] import[35,41] .[41,42] name[42,46] .[46,47] name[47,50] ;[50,51] import[52,58] .[58,59] name[59,63] ;[63,64] import[65,71] .[71,72] name[72,76] .[76,77] name[77,80] ;[80,81] import[82,88] .[88,89] name[89,93] .[93,94] name[94,108] =[109,110] true[111,115] ;[115,116] end=117
```

## parses: tree

```
Program[0,117] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="const"
    declarations: VariableDeclarator[6,21]
      id: Identifier[6,7] name="x"
      init: MetaProperty[10,21]
        meta: Identifier[10,16] name="import"
        property: Identifier[17,21] name="meta"
  body[1]: VariableDeclaration[23,51] kind="const"
    declarations: VariableDeclarator[29,50]
      id: Identifier[29,32] name="url"
      init: MemberExpression[35,50]
        object: MetaProperty[35,46]
          meta: Identifier[35,41] name="import"
          property: Identifier[42,46] name="meta"
        property: Identifier[47,50] name="url"
  body[2]: ExpressionStatement[52,64]
    expression: MetaProperty[52,63]
      meta: Identifier[52,58] name="import"
      property: Identifier[59,63] name="meta"
  body[3]: ExpressionStatement[65,81]
    expression: MemberExpression[65,80]
      object: MetaProperty[65,76]
        meta: Identifier[65,71] name="import"
        property: Identifier[72,76] name="meta"
      property: Identifier[77,80] name="url"
  body[4]: ExpressionStatement[82,116]
    expression: AssignmentExpression[82,115] operator="="
      left: MemberExpression[82,108]
        object: MetaProperty[82,93]
          meta: Identifier[82,88] name="import"
          property: Identifier[89,93] name="meta"
        property: Identifier[94,108] name="couldBeMutable"
      right: Literal[111,115] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
const x = import.meta;
const url = import.meta.url;
import.meta;
import.meta.url;
import.meta.couldBeMutable = true;
```

## prints {"mode":"minify"}: code

```
const x=import.meta;const url=import.meta.url;import.meta;import.meta.url;import.meta.couldBeMutable=true;
```

## prints {"mode":"copy"}: code

```
const x = import.meta;
const url = import.meta.url;
import.meta;
import.meta.url;
import.meta.couldBeMutable = true;

```
