## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] num[9,14]=187 :[14,15] string[16,23|17,22]="0xb_b" ,[23,24] comment[25,31|27,31|25,27]// num[34,42]=3003n :[42,43] string[44,54|45,53]="0xb_b_bn" ,[54,55] comment[56,63|58,63|56,58]// num[66,100]=536870915n :[100,101] string[102,138|103,137]="0b100000000000_000000000000000011n" comment[139,151|141,151|139,141]// }[152,153] end=154
```

## parses: tree

```
Program[0,154] sourceType="module"
  body: ExpressionStatement[0,153]
    expression: AssignmentExpression[0,153] operator="="
      left: Identifier[0,1] name="a"
      right: ObjectExpression[4,153]
        properties[0]: Property[9,23] kind="init"
          key: Literal[9,14] value=187 raw="0xb_b"
          value: Literal[16,23] value="0xb_b" raw="'0xb_b'"
        properties[1]: Property[34,54] kind="init"
          key: Literal[34,42] value=3003n raw="0xb_b_bn"
          value: Literal[44,54] value="0xb_b_bn" raw="'0xb_b_bn'"
        properties[2]: Property[66,138] kind="init"
          key: Literal[66,100] value=536870915n raw="0b100000000000_000000000000000011n"
          value: Literal[102,138] value="0b100000000000_000000000000000011n" raw="'0b100000000000_000000000000000011n'"
```

## prints {"mode":"beautify"}: code

```
a =
  {
    187: "0xb_b",
    3003: "0xb_b_bn",
    536870915: "0b100000000000_000000000000000011n"
  };
```

## prints {"mode":"minify"}: code

```
a={187:"0xb_b",3003:"0xb_b_bn",536870915:"0b100000000000_000000000000000011n"};
```

## prints {"mode":"copy"}: code

```
a = {

  0xb_b: '0xb_b', // 187
  0xb_b_bn: '0xb_b_bn', // 3003
  0b100000000000_000000000000000011n: '0b100000000000_000000000000000011n' // 536870915
}

```
