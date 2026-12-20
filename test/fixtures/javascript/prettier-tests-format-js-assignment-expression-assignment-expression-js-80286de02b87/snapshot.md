## tokenizes: tokens

```
this[0,4] .[4,5] name[5,9] =[10,11] this[12,16] .[16,17] name[17,24] =[25,26] this[27,31] .[31,32] name[32,41] =[42,43] num[44,45] ;[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: ExpressionStatement[0,46]
    expression: AssignmentExpression[0,45] operator="="
      left: MemberExpression[0,9]
        object: ThisExpression[0,4]
        property: Identifier[5,9] name="size"
      right: AssignmentExpression[12,45] operator="="
        left: MemberExpression[12,24]
          object: ThisExpression[12,16]
          property: Identifier[17,24] name="_origin"
        right: AssignmentExpression[27,45] operator="="
          left: MemberExpression[27,41]
            object: ThisExpression[27,31]
            property: Identifier[32,41] name="_capacity"
          right: Literal[44,45] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
this.size = this._origin = this._capacity = 0;
```

## prints {"mode":"minify"}: code

```
this.size=this._origin=this._capacity=0;
```

## prints {"mode":"copy"}: code

```
this.size = this._origin = this._capacity = 0;

```
